package com.palak.havenlane;

import java.math.BigDecimal;
import java.util.List;
import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Profile;

@SpringBootApplication
public class HavenLaneApplication {
    public static void main(String[] args) {
        SpringApplication.run(HavenLaneApplication.class, args);
    }

    @Bean
    @Profile("!test")
    ApplicationRunner sampleListings(PropertyRepository repo) {
        return args -> {
            if (repo.count() != 0) return;
            repo.saveAll(List.of(
                new PropertyListing("Gulmohar Heights", "Vijay Nagar", PropertyType.APARTMENT, 2, new BigDecimal("48"), "A balcony and covered parking."),
                new PropertyListing("Courtyard House", "Rau", PropertyType.VILLA, 3, new BigDecimal("89"), "A private courtyard and a study nook."),
                new PropertyListing("Orchard View", "Super Corridor", PropertyType.APARTMENT, 3, new BigDecimal("67"), "An open living area and green views.")
            ));
        };
    }
}
