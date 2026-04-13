using Microsoft.Extensions.DependencyInjection;
using System.Net;
using System.Net.Http;

namespace MicrovacWebCore.Helpers
{
    public static class HttpClientHelper
    {        
        public static IHttpClientBuilder AddAutomaticDecompression(this IHttpClientBuilder builder, DecompressionMethods decompressionMethods)
        {
            return builder.ConfigurePrimaryHttpMessageHandler(handler => new HttpClientHandler
            {
                AutomaticDecompression = decompressionMethods
            });
        }

        public static IHttpClientBuilder AddAutomaticDecompression(this IHttpClientBuilder builder)
        {
            return AddAutomaticDecompression(builder, DecompressionMethods.All);
        }
    }
}
