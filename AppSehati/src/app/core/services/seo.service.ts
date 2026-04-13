import { Injectable } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { MetaTag } from '../models/metatag';

@Injectable()
export class SeoService {
    private urlMeta: string = "og:url";
    private siteNameMeta: string = "og:site_name";
    private typeMeta: string = "og:type";
    private titleMeta: string = "og:title";
    private descriptionMeta: string = "og:description";
    private imageMeta: string = "og:image";
    private secureImageMeta: string = "og:image:secure_url";

    private twitterCardMeta: string = "twitter:card";
    private twitterTitleMeta: string = "twitter:title";
    private twitterDescriptionMeta: string = "twitter:description";
    private twitterSiteMeta: string = "twitter:site";
    private twitterImageMeta: string = "twitter:image";
    private twitterCreatorMeta: string = "twitter:creator";

    constructor(private metaService: Meta) { }

    public setOpenGraphTags(url: string, type: string, title: string, description: string, imageUrl: string): void {
        let tags: MetaTag[] = [
            new MetaTag(this.siteNameMeta, "Saksi Demokrasi"),
            new MetaTag(this.urlMeta, url),
            new MetaTag(this.typeMeta, type),
            new MetaTag(this.titleMeta, title),
            new MetaTag(this.descriptionMeta, description),            
        ];

        if (imageUrl)
            tags = [...tags, new MetaTag(this.imageMeta, imageUrl), new MetaTag(this.secureImageMeta, imageUrl)];

        this.setTags(tags);
    }

    public setTwitterTags(card: string, title: string, description: string, creator: string, imageUrl: string): void {
      let tags = [
        new MetaTag(this.twitterCardMeta, "summary_large_image"),
        new MetaTag(this.twitterTitleMeta, title),
        new MetaTag(this.twitterDescriptionMeta, description),
        // new MetaTag(this.twitterSiteMeta, "Saksi Demokrasi"),
        new MetaTag(this.twitterImageMeta, imageUrl),
        new MetaTag(this.twitterCreatorMeta, creator)
      ];

      this.setTags(tags);
    }

    private setTags(tags: MetaTag[]): void {
        tags.forEach(siteTag => {
            this.metaService.updateTag({ property: siteTag.name, content: siteTag.value });
        });
    }
}
