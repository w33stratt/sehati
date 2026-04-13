using System;
using System.IO;
using System.IO.Compression;
using System.Text;
using System.Threading.Tasks;
using MassTransit;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using MicrovacWebCore.Security;
using Model.Oss;
using Model.Oss.Dto;
using Model.Oss.MessageQueue;
using Newtonsoft.Json;
using ServiceExternal.Data;
using ServiceExternal.Helpers;
using ServiceExternal.Services;
using ServiceExternal.Storage;

namespace ServiceExternal.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/[controller]")]
    public class OssController : ControllerBase
    {
        private readonly ExternalDbContext dbContext;
        private readonly ILogger<OssController> logger;
        private readonly IConfiguration configuration;
        private readonly IOssService ossService;
        private readonly IStorageService storageService;

        private readonly IPublishEndpoint publishEndpoint;
        private readonly string receiveNibUploadPath = "Assets/ReceiveNib";
        private readonly string environment;

        public OssController(
            ExternalDbContext dbContext,
            ILogger<OssController> logger,
            IConfiguration configuration,
            IOssService ossService,
            IStorageService storageService,
            IPublishEndpoint publishEndpoint
        )
        {
            this.dbContext = dbContext;
            this.logger = logger;
            this.configuration = configuration;
            this.ossService = ossService;
            this.storageService = storageService;
            this.publishEndpoint = publishEndpoint;
            this.environment = configuration.GetValue<string>("Environment") ?? "Development";
        }

        [HttpGet("inquiry-nib/{nib}")]
        [ApiKey]
        public async Task<KemenhubOssResponseDto<InquiryNibCompactResponseDto>> InquiryNibAsync(string nib)
        {
            var result = await ossService.InquiryNibAsync(nib);
            return result;
        }

        [HttpPost("inquiry-nib")]
        [ApiKey]
        public async Task<KemenhubOssResponseDto<InquiryNibCompactResponseDto>> InquiryNibAsync(InquiryNibRequestDto model)
        {
            var result = await ossService.InquiryNibAsync(model);
            return result;
        }

        [HttpGet("inquiry-nib/{nib}/legal")]
        [AllowAnonymous]
        public async Task<KemenhubOssResponseDto<InquiryNibLegalResponseDto>> InquiryNibLegalAsync(string nib)
        {
            var result = await ossService.InquiryNibLegalAsync(nib);
            return result;
        }

        [HttpPost("inquiry-nib/legal")]
        [ApiKey]
        public async Task<KemenhubOssResponseDto<InquiryNibLegalResponseDto>> InquiryNibLegalAsync(InquiryNibRequestDto model)
        {
            var result = await ossService.InquiryNibLegalAsync(model);
            return result;
        }

        [HttpGet("inquiry-nib/{nib}/raw")]
        [AllowAnonymous]
        public async Task<object> InquiryNibRawAsync(string nib)
        {
            var raw = await ossService.InquiryNibRawAsync(nib);
            var result = JsonConvert.DeserializeObject(raw);
            return result;
        }

        [HttpPost("receive-nib")]
        public async Task<ReceiveNibResponseDto> ReceiveNibAsync([FromBody] ReceiveNibRequestDto model)
        {
            if (environment == "Development")
            {
                Request.Body.Seek(0, SeekOrigin.Begin);
                using StreamReader bodyStream = new StreamReader(Request.Body);
                var body = await bodyStream.ReadToEndAsync();

                var requestContent = new StringBuilder();
                requestContent.AppendLine("=== Request Info ===");
                requestContent.AppendLine($"method = {Request.Method.ToUpper()}");
                requestContent.AppendLine($"path = {Request.Path}");
                requestContent.AppendLine("-- headers");
                foreach (var (headerKey, headerValue) in Request.Headers)
                {
                    requestContent.AppendLine($"header = {headerKey}    value = {headerValue}");
                }

                logger.LogWarning(requestContent.ToString());
                logger.LogWarning("RECEIVE NIB: {@Body}", body);
            }

            // PUT REQUEST INTO RABBIT MQ
            var requestJson = JsonConvert.SerializeObject(model);

            var id = Guid.NewGuid().ToString("N");
            var queueItem = new ReceiveNibQueueItem
            {
                Id = id,
                Nib = model.Data.Nib,
                Data = ZipHelper.CompressToBase64(requestJson)
            };

            await publishEndpoint.Publish(queueItem);

            // WRITE TO FILE
            var directoryPath = Path.Combine(receiveNibUploadPath);
            await storageService.CreateDirectoryAsync(directoryPath);
            var fileName = string.Format("{0}-{1}-{2}.zip", model.Data.Nib, DateTime.UtcNow.ToString("yyyyMMdd"), id);
            var filePath = Path.Combine(directoryPath, fileName);

            using (var zipMs = new MemoryStream())
            {
                using (var archive = new ZipArchive(zipMs, ZipArchiveMode.Create, true))
                {
                    var entry = archive.CreateEntry("receive-nib.json", CompressionLevel.Optimal);
                    using var entryStream = entry.Open();
                    var receiveNibBytes = Encoding.UTF8.GetBytes(requestJson);
                    await entryStream.WriteAsync(receiveNibBytes);

                }

                zipMs.Seek(0, SeekOrigin.Begin);
                using var stream = await storageService.WriteAsync(filePath, zipMs);
            }

            var status = 1;
            var description = string.Empty;
            var response = new ReceiveNibResponseDto
            {
                Data = new ReceiveNibResponseDataDto
                {
                    Status = status,
                    Description = description
                }
            };

            return response;
        }

        [HttpPost("receive-file-ds")]
        public async Task<ReceiveFileDsResponseDto> ReceiveFileDsAsync([FromBody] ReceiveFileDsRequestDto model)
        {
            if (environment == "Development")
            {
                Request.Body.Seek(0, SeekOrigin.Begin);
                using StreamReader bodyStream = new StreamReader(Request.Body);
                var body = await bodyStream.ReadToEndAsync();

                var requestContent = new StringBuilder();
                requestContent.AppendLine("=== Request Info ===");
                requestContent.AppendLine($"method = {Request.Method.ToUpper()}");
                requestContent.AppendLine($"path = {Request.Path}");
                requestContent.AppendLine("-- headers");
                foreach (var (headerKey, headerValue) in Request.Headers)
                {
                    requestContent.AppendLine($"header = {headerKey}    value = {headerValue}");
                }

                logger.LogWarning(requestContent.ToString());
                logger.LogWarning("RECEIVE FILE DS: {@Body}", body);
            }

            var ossReceiveFileDsResponse = new OssReceiveFileDsResponse
            {
                Nib = model.Nib,
                OssLicenseId = model.LicenseId,
                OssLicenseFileUrl = model.LicenseFileUrl
            };

            dbContext.Add(ossReceiveFileDsResponse);
            await dbContext.SaveChangesAsync();

            var status = 1;
            var description = string.Empty;

            var response = new ReceiveFileDsResponseDto
            {
                Data = new ReceiveFileDsResponseDataDto
                {
                    Status = status,
                    Description = description
                }
            };

            return response;
        }

        [HttpPost("send-license-status")]
        [ApiKey]
        public async Task<SendLicenseStatusResponseDto> SendLicenseStatusAsync([FromBody] SendLicenseStatusRequestDto model)
        {
            var result = await ossService.SendLicenseStatusAsync(model);
            return result;
        }

        [HttpPost("send-license")]
        [ApiKey]
        public async Task<SendLicenseResponseDto> SendLicenseAsync([FromBody] SendLicenseRequestDto model)
        {
            // TODO: TEST!!!
            if (model.Data.LicenseStatus == OssLicenseStatus.Disetujui)
                model.Data.AttachmentFileUrl = "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf";

            var result = await ossService.SendLicenseAsync(model);
            return result;
        }
    }
}
