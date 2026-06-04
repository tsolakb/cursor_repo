package com.socialdance.web;

import com.socialdance.service.BannerUploadService;
import com.socialdance.web.dto.BannerUploadResponse;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/v1/uploads")
public class UploadController {

    private final BannerUploadService bannerUploadService;

    public UploadController(BannerUploadService bannerUploadService) {
        this.bannerUploadService = bannerUploadService;
    }

    @PostMapping("/banner")
    BannerUploadResponse uploadBanner(@RequestParam("file") MultipartFile file) {
        return new BannerUploadResponse(bannerUploadService.store(file));
    }
}
