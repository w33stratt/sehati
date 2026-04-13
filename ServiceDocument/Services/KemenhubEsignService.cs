using Microsoft.Extensions.Configuration;
using Model.Dto;
using Newtonsoft.Json;
using PdfSharpCore.Drawing;
using PdfSharpCore.Pdf;
using PdfSharpCore.Pdf.IO;
using ServiceDocument.Helpers;
using ServiceDocument.Services;
using System.IO;
using System.Net.Http;
using System.Threading.Tasks;

namespace ServiceSehati.Services
{
    public class KemenhubEsignService : IEsignService
    {
        private readonly string url;
        private readonly HttpClient client;
        private readonly string username;
        private readonly string password;
        private readonly string apiKey;

        public KemenhubEsignService(
            IConfiguration configuration,
            HttpClient client
        )
        {
            this.client = client;
            url = configuration["ESign:Host"];
            username = configuration["ESign:Username"];
            password = configuration["ESign:Password"];
            apiKey = configuration["Esign:ApiKey"];
        }

        public async Task<SignDocumentResponseDto> SignAsync(Stream document, string filePath, string nik, string passphrase)
        {
            using var newDocument = AddFooter(document);
            var streamContent = new StreamContent(newDocument);
            streamContent.Headers.Add("Content-Type", "application/pdf");

            var content = new MultipartFormDataContent
                {
                    { streamContent, "file", filePath },
                    { new StringContent(nik), "nik" },
                    { new StringContent(passphrase), "passphrase" },
                    { new StringContent("invisible"), "tampilan" },
                    { new StringContent("BASE64"), "jenis_response" }
                };

            var request = new HttpRequestMessage(HttpMethod.Post, url + "/sign/pdf");            
            request.Headers.Add("apiKey", apiKey);
            request.Content = content;

            var response = await client.SendAsync(request);
            var responseContent = response.Content;
            var responseString = await responseContent.ReadAsStringAsync();
            var result = JsonConvert.DeserializeObject<SignDocumentResponseDto>(responseString);
            
            return result;
        }
        
        public async Task<VerifyDocumentResponseDto> VerifyAsync(Stream document, string fileName)
        {
            var streamContent = new StreamContent(document);
            streamContent.Headers.Add("Content-Type", "application/pdf");

            var content = new MultipartFormDataContent
            {
                { streamContent, "signed_file", fileName },
            };

            var request = new HttpRequestMessage(HttpMethod.Post, url + "/sign/verify");
            request.Headers.Add("apiKey", apiKey);
            request.Content = content;

            var response = await client.SendAsync(request);
            var responseContent = response.Content;
            var responseString = await responseContent.ReadAsStringAsync();
            var settings = new JsonSerializerSettings { ContractResolver = new VerifyDocumentContractResolver() };
            var result = JsonConvert.DeserializeObject<VerifyDocumentResponseDto>(responseString, settings);
            return result;
        }

        private static Stream AddFooter(Stream pdf)
        {
            var document = PdfReader.Open(pdf, PdfDocumentOpenMode.Import);
            var newDocument = new PdfDocument();

            for (var pageIndex = 0; pageIndex < document.Pages.Count; pageIndex++)
            {
                var page = newDocument.AddPage(document.Pages[pageIndex]);
                var graphics = XGraphics.FromPdfPage(page);
                var font = new XFont("Arial", 6, XFontStyle.Italic);

                var footerString = "";
                graphics.DrawString(footerString, font, XBrushes.Black, new XRect(0, 0, page.Width, page.Height - 10), XStringFormats.BottomCenter);
            }

            var newPdf = new MemoryStream();
            newDocument.Save(newPdf, false);
            return newPdf;
        }

        //private static Stream AddFooterImage(Stream pdf)
        //{
        //    var document = PdfReader.Open(pdf, PdfDocumentOpenMode.Import);
        //    var newDocument = new PdfDocument();

        //    for (var pageIndex = 0; pageIndex < document.Pages.Count; pageIndex++)
        //    {
        //        var page = newDocument.AddPage(document.Pages[pageIndex]);
        //        var graphics = XGraphics.FromPdfPage(page);
        //        var image = new XImage()
        //        graphics.DrawImage(image, new XRect(0, 0, page.Width, page.Height - 10));
        //    }

        //    var newPdf = new MemoryStream();
        //    newDocument.Save(newPdf, false);
        //    return newPdf;
        //}
    }

}
