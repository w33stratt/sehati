using Microsoft.AspNetCore.WebUtilities;
using Microsoft.Net.Http.Headers;
using System.Text;

namespace MicrovacWebCore.Helpers
{
    public static class MultipartSectionExtensions
    {
        public static Encoding GetEncoding(this MultipartSection section)
        {
            var hasMediaTypeHeader = MediaTypeHeaderValue.TryParse(section.ContentType, out MediaTypeHeaderValue mediaType);            
            if (!hasMediaTypeHeader)
                return Encoding.UTF8;

            return mediaType.Encoding;
        }
    }
}