package com.palak.havenlane;

import java.math.BigDecimal;
import jakarta.validation.constraints.*;

public record PropertyForm(
    @NotBlank @Size(max = 100) String title,
    @NotBlank @Size(max = 80) String locality,
    @NotNull PropertyType type,
    @NotNull @Min(0) @Max(20) Integer bedrooms,
    @NotNull @DecimalMin("0.01") @Digits(integer = 8, fraction = 2) BigDecimal priceLakhs,
    @NotBlank @Size(max = 500) String description
) {}
