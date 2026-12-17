package com.palak.havenlane;

import java.math.BigDecimal;
import java.net.URI;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.DecimalMin;

@RestController
@RequestMapping("/api/properties")
public class PropertyController {
    private final PropertyService service;

    public PropertyController(PropertyService service) {
        this.service = service;
    }

    @GetMapping
    public List<PropertyListing> find(@RequestParam(required = false) String locality,
        @RequestParam(required = false) PropertyType type,
        @RequestParam(required = false) @DecimalMin("0.01") BigDecimal maxPrice) {
        return service.find(locality, type, maxPrice);
    }

    @GetMapping("/{id}")
    public PropertyListing get(@PathVariable long id) {
        return service.get(id);
    }

    @PostMapping
    public ResponseEntity<PropertyListing> create(@Valid @RequestBody PropertyForm form) {
        PropertyListing listing = service.create(form);
        return ResponseEntity.created(URI.create("/api/properties/" + listing.getId())).body(listing);
    }

    @PutMapping("/{id}")
    public PropertyListing update(@PathVariable long id, @Valid @RequestBody PropertyForm form) {
        return service.update(id, form);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
