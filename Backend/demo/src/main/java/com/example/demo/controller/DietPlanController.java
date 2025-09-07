package com.example.demo.controller;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000") // allow React frontend
public class DietPlanController {

    @Value("${gemini.api.key}")
    private String apiKey;

    private static final String GEMINI_URL =
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent";

    @PostMapping("/generate-plan")
    public ResponseEntity<?> generatePlan(@RequestBody Map<String, Object> userData) {
        try {
            String age = String.valueOf(userData.get("age"));
            String gender = String.valueOf(userData.get("gender"));
            String height = String.valueOf(userData.get("height"));
            String weight = String.valueOf(userData.get("weight"));
            String activityLevel = String.valueOf(userData.get("activityLevel"));
            String fitnessLevel = String.valueOf(userData.get("fitnessLevel"));
            String primaryGoal = String.valueOf(userData.get("primaryGoal"));
            String dietaryPreference = String.valueOf(userData.getOrDefault("dietaryPreference", "none"));
            String planType = String.valueOf(userData.getOrDefault("planType", "diet"));

            double h = Double.parseDouble(height);
            double w = Double.parseDouble(weight);
            double bmi = w / Math.pow(h / 100.0, 2);

            String prompt;
            if ("diet".equalsIgnoreCase(planType)) {
                prompt = String.format(
                        "You are a fitness and nutrition expert. Generate a personalized nutrition plan for a %s-year-old %s who is %s cm tall, weighs %s kg, has a BMI of %.1f, an activity level of \"%s\", a fitness level of %s/5, a primary goal of \"%s\", and a dietary preference of \"%s\".\n\n" +
                                "Provide the following sections:\nOverview\nSample Meal Plan\nWater Intake\nPro Tips",
                        age, gender, height, weight, bmi, activityLevel, fitnessLevel, primaryGoal, dietaryPreference
                );
            } else {
                prompt = String.format(
                        "You are a fitness expert. Generate a personalized workout plan for a %s-year-old %s who is %s cm tall, weighs %s kg, has a BMI of %.1f, an activity level of \"%s\", a fitness level of %s/5, and a primary goal of \"%s\".\n\n" +
                                "Provide the following sections:\nOverview\nWeekly Workout Plan\nWarm-Up and Cool-Down\nPro Tips",
                        age, gender, height, weight, bmi, activityLevel, fitnessLevel, primaryGoal
                );
            }

            // Prepare request
            RestTemplate restTemplate = new RestTemplate();
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);

            // Build the URL with the API key as a query parameter
            String finalUrl = UriComponentsBuilder.fromHttpUrl(GEMINI_URL)
                    .queryParam("key", apiKey)
                    .toUriString();

            String requestJson = """
                {
                  "contents": [
                    {
                      "parts": [
                        { "text": "%s" }
                      ]
                    }
                  ]
                }
                """.formatted(prompt.replace("\"", "\\\""));

            HttpEntity<String> entity = new HttpEntity<>(requestJson, headers);

            // Call Gemini API
            ResponseEntity<String> response = restTemplate.exchange(
                    finalUrl,
                    HttpMethod.POST,
                    entity,
                    String.class
            );

            // Extract text from Gemini's response
            ObjectMapper mapper = new ObjectMapper();
            JsonNode root = mapper.readTree(response.getBody());
            String plan = root.path("candidates").get(0)
                    .path("content").path("parts").get(0)
                    .path("text").asText();

            return ResponseEntity.ok(Map.of("plan", plan));

        } catch (Exception e) {
            return ResponseEntity.status(500).body(Map.of("error", e.getMessage()));
        }
    }
}
