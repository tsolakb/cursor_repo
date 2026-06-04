package com.socialdance.config;

import com.socialdance.service.BannerUploadService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    private final BannerUploadService bannerUploadService;
    private final String[] allowedOrigins;

    public WebConfig(
            BannerUploadService bannerUploadService,
            @Value("${app.cors.allowed-origins}") String allowedOrigins) {
        this.bannerUploadService = bannerUploadService;
        this.allowedOrigins = allowedOrigins.split(",");
    }

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        String dir = bannerUploadService.getBannerDirectory().toAbsolutePath().toString();
        registry.addResourceHandler("/uploads/banners/**").addResourceLocations("file:" + dir + "/");
    }

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins(allowedOrigins)
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true);
    }
}
