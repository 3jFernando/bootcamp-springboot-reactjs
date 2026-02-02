package com.microservices.soluquim_core.config;

import org.springframework.context.MessageSource;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.support.ReloadableResourceBundleMessageSource;
import org.springframework.core.io.Resource;
import org.springframework.core.io.support.PathMatchingResourcePatternResolver;
import org.springframework.validation.beanvalidation.LocalValidatorFactoryBean;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@Configuration
public class MessageSources {

    @Bean
    public MessageSource messageSource() {
        PathMatchingResourcePatternResolver resolver = new PathMatchingResourcePatternResolver();
        ReloadableResourceBundleMessageSource messageSource = new ReloadableResourceBundleMessageSource();

        try {
            Resource[] resources = resolver.getResources("classpath*:i18n/**/messages.properties");
            List<String> basenames = new ArrayList<>();

            for (Resource resource : resources) {
                String uri = resource.getURI().toString();
                if (uri.contains("i18n/")) {
                    String cleanPath = uri.substring(uri.indexOf("i18n/"));
                    cleanPath = cleanPath.replace(".properties", "");
                    String basename = "classpath:" + cleanPath;

                    if (!basenames.contains(basename)) {
                        basenames.add(basename);
                    }
                }
            }

            // Fallback for base messages
            if (!basenames.contains("classpath:i18n/messages")) {
                basenames.add("classpath:i18n/messages");
            }

            String[] basenamesArray = basenames.toArray(new String[0]);
            System.out.println("🚀 Basenames configurados: " + String.join(", ", basenamesArray));

            messageSource.setBasenames(basenamesArray);
            messageSource.setDefaultEncoding("UTF-8");
            messageSource.setFallbackToSystemLocale(false);

        } catch (IOException e) {
            System.err.println("❌ Error: " + e.getMessage());
            throw new RuntimeException(e);
        }

        return messageSource;
    }

    @Bean
    public LocalValidatorFactoryBean validator(MessageSource messageSource) {
        LocalValidatorFactoryBean bean = new LocalValidatorFactoryBean();
        bean.setValidationMessageSource(messageSource);
        return bean;
    }

}
