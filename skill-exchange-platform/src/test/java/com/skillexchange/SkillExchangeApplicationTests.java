package com.skillexchange;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:testdb")
class SkillExchangeApplicationTests {

    @Test
    void contextLoads() {
    }
}
