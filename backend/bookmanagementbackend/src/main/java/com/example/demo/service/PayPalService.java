//package com.example.demo.service;
//
//import java.net.URI;
//import java.net.http.*;
//import java.net.http.HttpRequest.BodyPublishers;
//import java.time.Duration;
//import java.util.Base64;
//import java.util.Map;
//import java.util.Optional;
//
//import org.springframework.beans.factory.annotation.Value;
//import org.springframework.stereotype.Service;
//
//import com.fasterxml.jackson.databind.ObjectMapper;
//
//@Service
//public class PayPalService {
//
//    @Value("${paypal.clientId}")
//    private String clientId;
//
//    @Value("${paypal.secret}")
//    private String secret;
//
//    @Value("${paypal.baseUrl}")
//    private String baseUrl;
//
//    private final HttpClient http = HttpClient.newBuilder()
//            .connectTimeout(Duration.ofSeconds(10))
//            .build();
//
//    private final ObjectMapper mapper = new ObjectMapper();
//
//    // 1) get access token
//    public String getAccessToken() throws Exception {
//        String auth = clientId + ":" + secret;
//        String encoded = Base64.getEncoder().encodeToString(auth.getBytes());
//
//        HttpRequest req = HttpRequest.newBuilder()
//                .uri(URI.create(baseUrl + "/v1/oauth2/token"))
//                .header("Authorization", "Basic " + encoded)
//                .header("Content-Type", "application/x-www-form-urlencoded")
//                .POST(BodyPublishers.ofString("grant_type=client_credentials"))
//                .build();
//
//        HttpResponse<String> resp = http.send(req, HttpResponse.BodyHandlers.ofString());
//        if (resp.statusCode() != 200) {
//            throw new RuntimeException("Failed to get PayPal access token: " + resp.body());
//        }
//        Map<?,?> json = mapper.readValue(resp.body(), Map.class);
//        return (String) json.get("access_token");
//    }
//
//    // 2) create order (returns Map with approval link and paypalOrderId)
//    public Map<String, String> createOrder(String accessToken, String returnUrl, String cancelUrl, String amount, String currency) throws Exception {
//
//        // body (purchase_units)
//        Map<String,Object> body = Map.of(
//            "intent", "CAPTURE",
//            "purchase_units", new Object[] {
//                Map.of("amount", Map.of(
//                    "currency_code", currency,
//                    "value", amount
//                ))
//            },
//            "application_context", Map.of(
//                "return_url", returnUrl,
//                "cancel_url", cancelUrl
//            )
//        );
//
//        String payload = mapper.writeValueAsString(body);
//
//        HttpRequest req = HttpRequest.newBuilder()
//                .uri(URI.create(baseUrl + "/v2/checkout/orders"))
//                .header("Authorization", "Bearer " + accessToken)
//                .header("Content-Type", "application/json")
//                .POST(BodyPublishers.ofString(payload))
//                .build();
//
//        HttpResponse<String> resp = http.send(req, HttpResponse.BodyHandlers.ofString());
//        if (resp.statusCode() != 201) {
//            throw new RuntimeException("Failed to create PayPal order: " + resp.statusCode() + " -> " + resp.body());
//        }
//        Map<String,Object> json = mapper.readValue(resp.body(), Map.class);
//        String paypalOrderId = (String) json.get("id");
//
//        // find approval link
//        @SuppressWarnings("unchecked")
//        var links = (java.util.List<Map<String,Object>>) json.get("links");
//        Optional<String> approve = links.stream()
//                .filter(l -> "approve".equals(l.get("rel")))
//                .map(l -> (String) l.get("href"))
//                .findFirst();
//
//        return Map.of("approveUrl", approve.orElse(""), "paypalOrderId", paypalOrderId);
//    }
//
//    // 3) capture order
//    public Map<String,Object> captureOrder(String accessToken, String paypalOrderId) throws Exception {
//        HttpRequest req = HttpRequest.newBuilder()
//                .uri(URI.create(baseUrl + "/v2/checkout/orders/" + paypalOrderId + "/capture"))
//                .header("Authorization", "Bearer " + accessToken)
//                .header("Content-Type", "application/json")
//                .POST(BodyPublishers.ofString("{}"))
//                .build();
//
//        HttpResponse<String> resp = http.send(req, HttpResponse.BodyHandlers.ofString());
//        if (resp.statusCode() >= 300) {
//            throw new RuntimeException("Failed to capture PayPal order: " + resp.statusCode() + " -> " + resp.body());
//        }
//        Map<String,Object> json = mapper.readValue(resp.body(), Map.class);
//        return json;
//    }
//}
