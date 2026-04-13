import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

@Pipe({
  name: 'getVideoEmbedUrl',
  pure: true
})
export class GetVideoEmbedUrlPipe implements PipeTransform {
  constructor(
    private sanitizer: DomSanitizer
  ) { }

  transform(url: string, autoplay: boolean = false) {
    let ytRegex = /^.*(youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    let fbRegex = /^(https?:\/\/)?(((www\.)?facebook\.com\/)|(fb\.watch\/))[a-zA-Z0-9(\.\?)?]/;

    let embedUrl: string;

    let youtubeMatch: string[] = url.match(ytRegex);
    if (youtubeMatch && youtubeMatch[2]) {
      embedUrl = 'https://www.youtube.com/embed/' + youtubeMatch[2];
      if (autoplay) embedUrl += '?autoplay=1';
    } else if (url.match(fbRegex)) {
      embedUrl = url;
    } else {
      embedUrl = url;
    }

    return this.sanitizer.bypassSecurityTrustResourceUrl(embedUrl);
  }
}
