//package com.example.demo.controller;
//
//import com.example.demo.model.Order;
//import com.example.demo.model.OrderStatus;
//import com.example.demo.repository.OrderRepository;
//import com.paypal.api.payments.*;
//import com.paypal.base.rest.*;
//import lombok.RequiredArgsConstructor;
//import org.springframework.web.bind.annotation.*;
//import java.util.*;
//
//@RestController
//@RequestMapping("/api/paypal")
//@RequiredArgsConstructor
//public class PayPalController {
//
//    private final APIContext apiContext;
//    private final OrderRepository orderRepo;
//
//    @PostMapping("/create")
//    public Map<String, String> createPayment(@RequestParam Long orderId) throws PayPalRESTException {
//
//        Order order = orderRepo.findById(orderId)
//                .orElseThrow(() -> new RuntimeException("Order not found"));
//
//        // Amount in USD (PayPal sandbox expects USD)
//        Amount amount = new Amount();
//        amount.setCurrency("USD");
//        amount.setTotal(String.format("%.2f", order.getTotal() / 90)); 
//        // (Convert INR to USD approx)
//
//        Transaction transaction = new Transaction();
//        transaction.setDescription("Order Payment");
//        transaction.setAmount(amount);
//
//        List<Transaction> transactions = new ArrayList<>();
//        transactions.add(transaction);
//
//        Payer payer = new Payer();
//        payer.setPaymentMethod("paypal");
//
//        RedirectUrls redirectUrls = new RedirectUrls();
//        redirectUrls.setCancelUrl("http://localhost:5173/payment-failed");
//        redirectUrls.setReturnUrl("http://localhost:5173/payment-success?orderId=" + orderId);
//
//        Payment payment = new Payment();
//        payment.setIntent("sale");
//        payment.setPayer(payer);
//        payment.setRedirectUrls(redirectUrls);
//        payment.setTransactions(transactions);
//
//        Payment createdPayment = payment.create(apiContext);
//
//        // Extract approval url
//        String approvalUrl = createdPayment.getLinks().stream()
//                .filter(l -> l.getRel().equals("approval_url"))
//                .findFirst()
//                .get()
//                .getHref();
//
//        Map<String, String> resp = new HashMap<>();
//        resp.put("url", approvalUrl);
//
//        return resp;
//    }
//
//    @GetMapping("/success")
//    public String successPay(
//            @RequestParam Long orderId,
//            @RequestParam("paymentId") String paymentId,
//            @RequestParam("PayerID") String payerId
//    ) throws PayPalRESTException {
//
//        Payment payment = Payment.get(apiContext, paymentId);
//
//        PaymentExecution execution = new PaymentExecution();
//        execution.setPayerId(payerId);
//        Payment executedPayment = payment.execute(apiContext, execution);
//
//        if ("approved".equalsIgnoreCase(executedPayment.getState())) {
//            Order order = orderRepo.findById(orderId).orElseThrow();
//            order.setStatus(OrderStatus.PAID);
//            orderRepo.save(order);
//            return "SUCCESS";
//        }
//        return "FAILED";
//    }
//}
package com.example.demo.controller;

import com.example.demo.model.Order;
import com.example.demo.model.OrderStatus;
import com.example.demo.repository.OrderRepository;
import com.paypal.api.payments.*;
import com.paypal.base.rest.*;
import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/paypal")
@RequiredArgsConstructor
public class PayPalController {

    private final APIContext apiContext;
    private final OrderRepository orderRepo;

    // CREATE PAYMENT -----------------------------------------------------------
    @PostMapping("/create")
    public Map<String, String> createPayment(@RequestParam Long orderId) throws PayPalRESTException {

        System.out.println("➡️ PayPal Create Called, orderId = " + orderId);

        Order order = orderRepo.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        // Convert INR → USD (rough conversion)
        double usdAmount = order.getTotal() / 90.0;

        Amount amount = new Amount();
        amount.setCurrency("USD");
        amount.setTotal(String.format("%.2f", usdAmount));

        Transaction transaction = new Transaction();
        transaction.setDescription("BookStore Order Payment");
        transaction.setAmount(amount);

        List<Transaction> transactions = Collections.singletonList(transaction);

        Payer payer = new Payer();
        payer.setPaymentMethod("paypal");

        RedirectUrls redirectUrls = new RedirectUrls();
        redirectUrls.setCancelUrl("http://localhost:5173/payment-failed");
        redirectUrls.setReturnUrl("http://localhost:5173/payment-success?orderId=" + orderId);

        Payment payment = new Payment();
        payment.setIntent("sale");
        payment.setPayer(payer);
        payment.setRedirectUrls(redirectUrls);
        payment.setTransactions(transactions);

        Payment createdPayment = payment.create(apiContext);

        System.out.println("✔ PayPal Payment Created: " + createdPayment);

        // Get approval URL safely
        String approvalUrl = createdPayment.getLinks().stream()
                .filter(link -> "approval_url".equals(link.getRel()))
                .findFirst()
                .map(Links::getHref)
                .orElse("");

        System.out.println("➡️ Approval URL = " + approvalUrl);

        Map<String, String> response = new HashMap<>();
        response.put("url", approvalUrl);
        return response;
    }

    // SUCCESS CALLBACK ---------------------------------------------------------
    @GetMapping("/success")
    public Map<String, Object> successPay(
            @RequestParam Long orderId,
            @RequestParam("paymentId") String paymentId,
            @RequestParam("PayerID") String payerId
    ) throws PayPalRESTException {

        System.out.println("✔ PayPal SUCCESS callback received");

        Payment payment = Payment.get(apiContext, paymentId);

        PaymentExecution execution = new PaymentExecution();
        execution.setPayerId(payerId);

        Payment executedPayment = payment.execute(apiContext, execution);

        System.out.println("✔ PayPal Executed State = " + executedPayment.getState());

        boolean approved = "approved".equalsIgnoreCase(executedPayment.getState());

        if (approved) {
            Order order = orderRepo.findById(orderId).orElseThrow();

            // Extract PayPal sale transaction ID
            String saleId = executedPayment.getTransactions()
                    .get(0)
                    .getRelatedResources()
                    .get(0)
                    .getSale()
                    .getId();

            System.out.println("✔ PayPal Sale ID = " + saleId);

            order.setStatus(OrderStatus.PAID);
            order.setPaymentTransactionId(saleId); 
            orderRepo.save(order);

            return Map.of(
                    "status", "success",
                    "paypalSaleId", saleId,
                    "orderId", orderId
            );
        }

        return Map.of("status", "failed");
    }

    // CANCEL PAYMENT -----------------------------------------------------------
    @GetMapping("/cancel")
    public Map<String, String> cancelPay() {
        System.out.println("❌ PayPal Cancel triggered");
        return Map.of("status", "cancelled");
    }
}
