package com.example.demo.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name="recipes")
public class Recipe {
    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String ingredients;

    @Column(columnDefinition = "TEXT") // ✅ Added this
    private String method;

    private String type;
    private int prepTime;
    private String cuisine;
    private String mainIngredient;

    @Column(columnDefinition = "TEXT") // ✅ Added this
    private String imageUrl;

    private String description;
    private String posted_by;


    @ManyToOne
    @JoinColumn(name="user_id")
    private User user;
}