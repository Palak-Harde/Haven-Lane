package com.palak.havenlane;

import java.math.BigDecimal;
import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class PropertyService {
    private final PropertyRepository repo;

    public PropertyService(PropertyRepository repo) {
        this.repo = repo;
    }

    @Transactional(readOnly = true)
    public List<PropertyListing> find(String locality, PropertyType type, BigDecimal maxPrice) {
        return repo.findAll(Sort.by(Sort.Direction.DESC, "id")).stream()
            .filter(p -> locality == null || locality.isBlank() || p.getLocality().equalsIgnoreCase(locality.trim()))
            .filter(p -> type == null || p.getType() == type)
            .filter(p -> maxPrice == null || p.getPriceLakhs().compareTo(maxPrice) <= 0)
            .toList();
    }

    @Transactional(readOnly = true)
    public PropertyListing get(long id) {
        return repo.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Listing not found"));
    }

    @Transactional
    public PropertyListing create(PropertyForm form) {
        return repo.save(new PropertyListing(form.title(), form.locality(), form.type(),
            form.bedrooms(), form.priceLakhs(), form.description()));
    }

    @Transactional
    public PropertyListing update(long id, PropertyForm form) {
        PropertyListing listing = get(id);
        listing.setDetails(form.title(), form.locality(), form.type(), form.bedrooms(), form.priceLakhs(), form.description());
        return repo.save(listing);
    }

    @Transactional
    public void delete(long id) {
        repo.delete(get(id));
    }
}
