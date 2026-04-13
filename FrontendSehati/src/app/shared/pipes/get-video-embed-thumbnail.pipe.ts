import { HttpClient } from '@angular/common/http';
import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

@Pipe({
  name: 'getVideoThumbnailUrl',
  pure: true
})
export class GetVideoThumbnailUrlPipe implements PipeTransform {
  constructor(
    private sanitizer: DomSanitizer
  ) { }

  transform(url: string) {
    let ytRegex = /^.*(youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    let fbRegex = /^https?:\/\/www\.facebook\.com\/.*?video(?:s|\.php.*?[?&](?:id|v)=)\/?([^\/&\n]+).*$/

    let thumbnailUrl: string;

    let youtubeMatch: string[] = url.match(ytRegex);
    let facebookMatch: string[] = url.match(fbRegex);
    if (youtubeMatch && youtubeMatch[2]) {
      thumbnailUrl = `https://img.youtube.com/vi/${youtubeMatch[2]}/0.jpg`;
    } else if (facebookMatch && facebookMatch[1]) {
      // let fbVideoId = facebookMatch[1].split('%2F').join('');
      // thumbnailUrl = `https://graph.facebook.com/${fbVideoId}/picture`;
      thumbnailUrl = `https://img.youtube.com/vi/xyz/0.jpg`;
    } else {
      thumbnailUrl = `https://img.youtube.com/vi/xyz/0.jpg`;
    }

    return thumbnailUrl;
  }
}
