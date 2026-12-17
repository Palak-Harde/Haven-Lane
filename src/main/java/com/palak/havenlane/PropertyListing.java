package com.palak.havenlane;

import java.math.BigDecimal;
import jakarta.persistence.*;

@Entity
@Table(name = "property_listings")
public class PropertyListing {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String title;

    @Column(nullable = false, length = 80)
    private String locality;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private PropertyType type;

    @Column(nullable = false)
    private int bedrooms;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal priceLakhs;

    @Column(nullable = false, length = 500)
    private String description;

    protected PropertyListing() {}

    public PropertyListing(String title, String locality, PropertyType type,
                           int bedrooms, BigDecimal priceLakhs, String description) {
        setDetails(title, locality, type, bedrooms, priceLakhs, description);
    }

    public void setDetails(String title, String locality, PropertyType type,
                           int bedrooms, BigDecimal priceLakhs, String description) {
        this.title = title.trim();
        this.locality = locality.trim();
        this.type = type;
        this.bedrooms = bedrooms;
        this.priceLakhs = priceLakhs;
        this.description = description.trim();
    }

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getLocality() { return locality; }
    public PropertyType getType() { return type; }
    public int getBedrooms() { return bedrooms; }
    public BigDecimal getPriceLakhs() { return priceLakhs; }
    public String getDescription() { return description; }
}
