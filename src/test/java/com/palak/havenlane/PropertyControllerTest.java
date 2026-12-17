package com.palak.havenlane;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@Transactional
class PropertyControllerTest {
    @Autowired MockMvc mvc;
    @Autowired ObjectMapper mapper;

    @Test
    void listingLifecyclePersistsAndFiltersTheData() throws Exception {
        String data = """
            {"title":"Test Home","locality":"Rau","type":"VILLA",
             "bedrooms":3,"priceLakhs":72.50,"description":"Testing the database flow."}
            """;
        var created = mvc.perform(post("/api/properties").contentType(MediaType.APPLICATION_JSON).content(data))
            .andExpect(status().isCreated()).andExpect(jsonPath("$.title").value("Test Home")).andReturn();
        long id = mapper.readTree(created.getResponse().getContentAsString()).path("id").asLong();
        mvc.perform(get("/api/properties").param("locality","rau").param("type","VILLA").param("maxPrice","80"))
            .andExpect(status().isOk()).andExpect(jsonPath("$[0].id").value((int) id));
        mvc.perform(get("/api/properties").param("maxPrice","60"))
            .andExpect(status().isOk()).andExpect(jsonPath("$.length()").value(0));
        mvc.perform(put("/api/properties/"+id).contentType(MediaType.APPLICATION_JSON).content(data.replace("Test Home","Updated Home")))
            .andExpect(status().isOk()).andExpect(jsonPath("$.title").value("Updated Home"));
        mvc.perform(delete("/api/properties/"+id)).andExpect(status().isNoContent());
        mvc.perform(get("/api/properties/"+id)).andExpect(status().isNotFound());
    }

    @Test
    void rejectsAnIncompleteAndInvalidListing() throws Exception {
        mvc.perform(post("/api/properties").contentType(MediaType.APPLICATION_JSON)
            .content("{\"title\":\"\",\"priceLakhs\":-1}")).andExpect(status().isBadRequest());
    }
}
