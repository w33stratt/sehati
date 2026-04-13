using Flurl;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using Model.Dto;
using Model.Layanan.EBLANKO.Dto;
using Model.Layanan.KerjaKeruk.Dto;
using Model.Layanan.KerjaKerukReklamasi.Dto;
using Model.Layanan.KerjaReklamasi.Dto;
using Model.Layanan.PemanfaatanGarisPantai.Dto;
using Model.Layanan.PemanfaatanInstalasiPerairan.Dto;
using Model.Layanan.PembangunanInstalasiPerairan.Dto;
using Model.Layanan.PembongkaranInstalasiPerairan.Dto;
using Model.Layanan.RSO.Dto;
using Model.Layanan.Salvage.Dto;
using Model.Layanan.Siukak.Dto;
using Model.Layanan.Sutt.Dto;
using Model.Layanan.TERSUS.Pembangunan.Dto;
using Model.Layanan.TERSUS.Pengembangan.Dto;
using Model.Layanan.TERSUS.Pengoperasian.Dto;
using Model.Layanan.TERSUS.Penyesuaian.Dto;
using Model.Layanan.TERSUS.PerpanjanganPembangunan.Dto;
using Model.Layanan.TERSUS.PerpanjanganPengembangan.Dto;
using Model.Layanan.TERSUS.PerpanjanganPengoperasian.Dto;
using Model.Layanan.TUKS.Pembangunan.Dto;
using Model.Layanan.TUKS.Pengembangan.Dto;
using Model.Layanan.TUKS.Pengoperasian.Dto;
using Model.Layanan.TUKS.Penyesuaian.Dto;
using Model.Layanan.TUKS.PerpanjanganPembangunan.Dto;
using Model.Layanan.TUKS.PerpanjanganPengembangan.Dto;
using Model.Layanan.TUKS.PerpanjanganPengoperasian.Dto;
using Model.Report;
using Newtonsoft.Json;
using ServiceSehati.Services.Interfaces;
using System.IO;
using System.Net.Http;
using System.Text;
using System.Threading.Tasks;

namespace ServiceSehati.Services
{
    public class SehatiDocumentService : IDocumentService
    {
        private readonly ILogger<SehatiDocumentService> logger;
        private readonly HttpClient httpClient;
        private readonly string host;
        private readonly string apiKey;

        public SehatiDocumentService(
            ILogger<SehatiDocumentService> logger,
            HttpClient httpClient,
            IConfiguration configuration
        )
        {
            this.logger = logger;
            this.httpClient = httpClient;

            host = configuration["ServiceDocument:Host"];
            apiKey = configuration["ServiceDocument:ApiKey"];
        }

        #region PEMBANGUNAN TERSUS
        public async Task<Stream> GeneratePembangunanTersusBeritaAcaraAsync(PembangunanTersusGenerateBeritaAcaraRequestDto model, int type)
        {
            var endpoint = "api/v1/report/tersus/pembangunan/berita-acara";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePembangunanTersusInvoiceAsync(ReportInvoiceDto model, int type)
        {
            var endpoint = "api/v1/report/tersus/pembangunan/invoice";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePembangunanTersusPermitAsync(PembangunanTersusGeneratePermitRequestDto model, int type)
        {
            var endpoint = "api/v1/report/tersus/pembangunan/permit";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePembangunanTersusReceiptAsync(ReportReceiptDto model, int type)
        {
            var endpoint = "api/v1/report/tersus/pembangunan/receipt";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        #endregion PEMBANGUNAN TERSUS

        #region PENGEMBANGAN TERSUS
        public async Task<Stream> GeneratePengembanganTersusBeritaAcaraAsync(PengembanganTersusGenerateBeritaAcaraRequestDto model, int type)
        {
            var endpoint = "api/v1/report/tersus/pengembangan/berita-acara";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePengembanganTersusInvoiceAsync(ReportInvoiceDto model, int type)
        {
            var endpoint = "api/v1/report/tersus/pengembangan/invoice";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePengembanganTersusPermitAsync(PengembanganTersusGeneratePermitRequestDto model, int type)
        {
            var endpoint = "api/v1/report/tersus/pengembangan/permit";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePengembanganTersusReceiptAsync(ReportReceiptDto model, int type)
        {
            var endpoint = "api/v1/report/tersus/pengembangan/receipt";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        #endregion PENGEMBANGAN TERSUS

        #region PENGOPERASIAN TERSUS
        public async Task<Stream> GeneratePengoperasianTersusBeritaAcaraAsync(PengoperasianTersusGenerateBeritaAcaraRequestDto model, int type)
        {
            var endpoint = "api/v1/report/tersus/pengoperasian/berita-acara";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePengoperasianTersusInvoiceAsync(ReportInvoiceDto model, int type)
        {
            var endpoint = "api/v1/report/tersus/pengoperasian/invoice";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePengoperasianTersusPermitAsync(PengoperasianTersusGeneratePermitRequestDto model, int type)
        {
            var endpoint = "api/v1/report/tersus/pengoperasian/permit";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePengoperasianTersusReceiptAsync(ReportReceiptDto model, int type)
        {
            var endpoint = "api/v1/report/tersus/pengoperasian/receipt";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        #endregion PENGOPERASIAN TERSUS

        #region PERPANJANGAN PENGOPERASIAN TERSUS
        public async Task<Stream> GeneratePerpanjanganPengoperasianTersusBeritaAcaraAsync(PerpanjanganPengoperasianTersusGenerateBeritaAcaraRequestDto model, int type)
        {
            var endpoint = "api/v1/report/tersus/perpanjangan/pengoperasian/berita-acara";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePerpanjanganPengoperasianTersusInvoiceAsync(ReportInvoiceDto model, int type)
        {
            var endpoint = "api/v1/report/tersus/perpanjangan/pengoperasian/invoice";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePerpanjanganPengoperasianTersusPermitAsync(PerpanjanganPengoperasianTersusGeneratePermitRequestDto model, int type)
        {
            var endpoint = "api/v1/report/tersus/perpanjangan/pengoperasian/permit";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePerpanjanganPengoperasianTersusReceiptAsync(ReportReceiptDto model, int type)
        {
            var endpoint = "api/v1/report/tersus/perpanjangan/pengoperasian/receipt";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        #endregion PERPANJANGAN PENGOPERASIAN TERSUS

        #region PERPANJANGAN PEMBANGUNAN TERSUS
        public async Task<Stream> GeneratePerpanjanganPembangunanTersusBeritaAcaraAsync(PerpanjanganPembangunanTersusGenerateBeritaAcaraRequestDto model, int type)
        {
            var endpoint = "api/v1/report/tersus/perpanjangan/pembangunan/berita-acara";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePerpanjanganPembangunanTersusInvoiceAsync(ReportInvoiceDto model, int type)
        {
            var endpoint = "api/v1/report/tersus/perpanjangan/pembangunan/invoice";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePerpanjanganPembangunanTersusPermitAsync(PerpanjanganPembangunanTersusGeneratePermitRequestDto model, int type)
        {
            var endpoint = "api/v1/report/tersus/perpanjangan/pembangunan/permit";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePerpanjanganPembangunanTersusReceiptAsync(ReportReceiptDto model, int type)
        {
            var endpoint = "api/v1/report/tersus/perpanjangan/pembangunan/receipt";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        #endregion PERPANJANGAN PEMBANGUNAN TERSUS

        #region PERPANJANGAN PENGEMBANGAN TERSUS
        public async Task<Stream> GeneratePerpanjanganPengembanganTersusBeritaAcaraAsync(PerpanjanganPengembanganTersusGenerateBeritaAcaraRequestDto model, int type)
        {
            var endpoint = "api/v1/report/tersus/perpanjangan/pengembangan/berita-acara";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePerpanjanganPengembanganTersusInvoiceAsync(ReportInvoiceDto model, int type)
        {
            var endpoint = "api/v1/report/tersus/perpanjangan/pengembangan/invoice";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePerpanjanganPengembanganTersusPermitAsync(PerpanjanganPengembanganTersusGeneratePermitRequestDto model, int type)
        {
            var endpoint = "api/v1/report/tersus/perpanjangan/pengembangan/permit";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePerpanjanganPengembanganTersusReceiptAsync(ReportReceiptDto model, int type)
        {
            var endpoint = "api/v1/report/tersus/perpanjangan/pengembangan/receipt";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        #endregion PERPANJANGAN PENGEMBANGAN TERSUS

        #region PENYESUAIAN TERSUS
        public async Task<Stream> GeneratePenyesuaianTersusBeritaAcaraAsync(PenyesuaianTersusGenerateBeritaAcaraRequestDto model, int type)
        {
            var endpoint = "api/v1/report/tersus/penyesuaian/berita-acara";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePenyesuaianTersusInvoiceAsync(ReportInvoiceDto model, int type)
        {
            var endpoint = "api/v1/report/tersus/penyesuaian/invoice";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePenyesuaianTersusPermitAsync(PenyesuaianTersusGeneratePermitRequestDto model, int type)
        {
            var endpoint = "api/v1/report/tersus/penyesuaian/permit";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePenyesuaianTersusReceiptAsync(ReportReceiptDto model, int type)
        {
            var endpoint = "api/v1/report/tersus/penyesuaian/receipt";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        #endregion PEMBANGUNAN TERSUS

        #region PEMBANGUNAN TUKS
        public async Task<Stream> GeneratePembangunanTuksBeritaAcaraAsync(PembangunanTuksGenerateBeritaAcaraRequestDto model, int type)
        {
            var endpoint = "api/v1/report/tuks/pembangunan/berita-acara";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePembangunanTuksInvoiceAsync(ReportInvoiceDto model, int type)
        {
            var endpoint = "api/v1/report/tuks/pembangunan/invoice";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePembangunanTuksPermitAsync(PembangunanTuksGeneratePermitRequestDto model, int type)
        {
            var endpoint = "api/v1/report/tuks/pembangunan/permit";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePembangunanTuksReceiptAsync(ReportReceiptDto model, int type)
        {
            var endpoint = "api/v1/report/tuks/pembangunan/receipt";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        #endregion PEMBANGUNAN TUKS

        #region PENGEMBANGAN TUKS
        public async Task<Stream> GeneratePengembanganTuksBeritaAcaraAsync(PengembanganTuksGenerateBeritaAcaraRequestDto model, int type)
        {
            var endpoint = "api/v1/report/tuks/pengembangan/berita-acara";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePengembanganTuksInvoiceAsync(ReportInvoiceDto model, int type)
        {
            var endpoint = "api/v1/report/tuks/pengembangan/invoice";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePengembanganTuksPermitAsync(PengembanganTuksGeneratePermitRequestDto model, int type)
        {
            var endpoint = "api/v1/report/tuks/pengembangan/permit";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePengembanganTuksReceiptAsync(ReportReceiptDto model, int type)
        {
            var endpoint = "api/v1/report/tuks/pengembangan/receipt";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        #endregion PENGEMBANGAN TUKS

        #region PENGOPERASIAN TUKS
        public async Task<Stream> GeneratePengoperasianTuksBeritaAcaraAsync(PengoperasianTuksGenerateBeritaAcaraRequestDto model, int type)
        {
            var endpoint = "api/v1/report/tuks/pengoperasian/berita-acara";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePengoperasianTuksInvoiceAsync(ReportInvoiceDto model, int type)
        {
            var endpoint = "api/v1/report/tuks/pengoperasian/invoice";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePengoperasianTuksPermitAsync(PengoperasianTuksGeneratePermitRequestDto model, int type)
        {
            var endpoint = "api/v1/report/tuks/pengoperasian/permit";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePengoperasianTuksReceiptAsync(ReportReceiptDto model, int type)
        {
            var endpoint = "api/v1/report/tuks/pengoperasian/receipt";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        #endregion PENGOPERASIAN TUKS

        #region PERPANJANGAN PENGOPERASIAN TUKS
        public async Task<Stream> GeneratePerpanjanganPengoperasianTuksBeritaAcaraAsync(PerpanjanganPengoperasianTuksGenerateBeritaAcaraRequestDto model, int type)
        {
            var endpoint = "api/v1/report/tuks/perpanjangan/pengoperasian/berita-acara";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePerpanjanganPengoperasianTuksInvoiceAsync(ReportInvoiceDto model, int type)
        {
            var endpoint = "api/v1/report/tuks/perpanjangan/pengoperasian/invoice";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePerpanjanganPengoperasianTuksPermitAsync(PerpanjanganPengoperasianTuksGeneratePermitRequestDto model, int type)
        {
            var endpoint = "api/v1/report/tuks/perpanjangan/pengoperasian/permit";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePerpanjanganPengoperasianTuksReceiptAsync(ReportReceiptDto model, int type)
        {
            var endpoint = "api/v1/report/tuks/perpanjangan/pengoperasian/receipt";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        #endregion PERPANJANGAN PENGOPERASIAN TUKS

        #region PERPANJANGAN PEMBANGUNAN TUKS
        public async Task<Stream> GeneratePerpanjanganPembangunanTuksBeritaAcaraAsync(PerpanjanganPembangunanTuksGenerateBeritaAcaraRequestDto model, int type)
        {
            var endpoint = "api/v1/report/tuks/perpanjangan/pembangunan/berita-acara";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePerpanjanganPembangunanTuksInvoiceAsync(ReportInvoiceDto model, int type)
        {
            var endpoint = "api/v1/report/tuks/perpanjangan/pembangunan/invoice";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePerpanjanganPembangunanTuksPermitAsync(PerpanjanganPembangunanTuksGeneratePermitRequestDto model, int type)
        {
            var endpoint = "api/v1/report/tuks/perpanjangan/pembangunan/permit";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePerpanjanganPembangunanTuksReceiptAsync(ReportReceiptDto model, int type)
        {
            var endpoint = "api/v1/report/tuks/perpanjangan/pembangunan/receipt";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        #endregion PERPANJANGAN PEMBANGUNAN TUKS

        #region PERPANJANGAN PENGEMBANGAN TUKS
        public async Task<Stream> GeneratePerpanjanganPengembanganTuksBeritaAcaraAsync(PerpanjanganPengembanganTuksGenerateBeritaAcaraRequestDto model, int type)
        {
            var endpoint = "api/v1/report/tuks/perpanjangan/pengembangan/berita-acara";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePerpanjanganPengembanganTuksInvoiceAsync(ReportInvoiceDto model, int type)
        {
            var endpoint = "api/v1/report/tuks/perpanjangan/pengembangan/invoice";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePerpanjanganPengembanganTuksPermitAsync(PerpanjanganPengembanganTuksGeneratePermitRequestDto model, int type)
        {
            var endpoint = "api/v1/report/tuks/perpanjangan/pengembangan/permit";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePerpanjanganPengembanganTuksReceiptAsync(ReportReceiptDto model, int type)
        {
            var endpoint = "api/v1/report/tuks/perpanjangan/pengembangan/receipt";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        #endregion PERPANJANGAN PENGEMBANGAN TUKS

        #region PENYESUAIAN TUKS
        public async Task<Stream> GeneratePenyesuaianTuksBeritaAcaraAsync(PenyesuaianTuksGenerateBeritaAcaraRequestDto model, int type)
        {
            var endpoint = "api/v1/report/tuks/penyesuaian/berita-acara";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePenyesuaianTuksInvoiceAsync(ReportInvoiceDto model, int type)
        {
            var endpoint = "api/v1/report/tuks/penyesuaian/invoice";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePenyesuaianTuksPermitAsync(PenyesuaianTuksGeneratePermitRequestDto model, int type)
        {
            var endpoint = "api/v1/report/tuks/penyesuaian/permit";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GeneratePenyesuaianTuksReceiptAsync(ReportReceiptDto model, int type)
        {
            var endpoint = "api/v1/report/tuks/penyesuaian/receipt";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        #endregion PENYESUAIAN TUKS

        #region SIUKAK
        public async Task<Stream> GenerateSiukakEvaluationInvoiceAsync(ReportInvoiceDto model, int type)
        {
            var endpoint = "api/v1/report/siukak/evaluation/invoice";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GenerateSiukakEvaluationReceiptAsync(ReportReceiptDto model, int type)
        {
            var endpoint = "api/v1/report/siukak/evaluation/receipt";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GenerateSiukakInvoiceAsync(ReportInvoiceDto model, int type)
        {
            var endpoint = "api/v1/report/siukak/invoice";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GenerateSiukakReceiptAsync(ReportReceiptDto model, int type)
        {
            var endpoint = "api/v1/report/siukak/receipt";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GenerateSiukakPermitAsync(SiukakGeneratePermitRequestDto model, int type)
        {
            var endpoint = "api/v1/report/siukak/permit";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        #endregion SIUKAK

        #region SALVAGE

        public async Task<Stream> GenerateSalvageInvoiceAsync(ReportInvoiceDto model, int type)
        {
            var endpoint = "api/v1/report/pba/salvage/invoice";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GenerateSalvagePermitAsync(SalvageGeneratePermitRequestDto model, int type)
        {
            var endpoint = "api/v1/report/pba/salvage/permit";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<Stream> GenerateSalvageReceiptAsync(ReportReceiptDto model, int type)
        {
            var endpoint = "api/v1/report/pba/salvage/receipt";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        #endregion SALVAGE

        #region Perizinan Pelabuhan
        // kerja keruk
        public async Task<Stream> GenerateKerjaKerukInvoiceAsync(ReportInvoiceDto model, int type)
        {
            var endpoint = "api/v1/report/keruk/kerja/invoice";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        public async Task<Stream> GenerateKerjaKerukReceiptAsync(ReportReceiptDto model, int type)
        {
            var endpoint = "api/v1/report/keruk/kerja/receipt";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        public async Task<Stream> GenerateKerjaKerukPermitAsync(KerjaKerukGeneratePermitRequestDto model, int type)
        {
            var endpoint = "api/v1/report/keruk/kerja/permit";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        // Keruk (perpanjangan)
        public async Task<Stream> GeneratePerpanjanganKerjaKerukInvoiceAsync(ReportInvoiceDto model, int type)
        {
            var endpoint = "api/v1/report/keruk/perpanjangan/invoice";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        public async Task<Stream> GeneratePerpanjanganKerjaKerukReceiptAsync(ReportReceiptDto model, int type)
        {
            var endpoint = "api/v1/report/keruk/perpanjangan/receipt";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        public async Task<Stream> GeneratePerpanjanganKerjaKerukPermitAsync(KerjaKerukGeneratePermitRequestDto model, int type)
        {
            var endpoint = "api/v1/report/keruk/perpanjangan/permit";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        #endregion Perizinan Pelabuhan

        // reklamasi
        public async Task<Stream> GenerateKerjaReklamasiInvoiceAsync(ReportInvoiceDto model, int type)
        {
            var endpoint = "api/v1/report/reklamasi/kerja/invoice";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        public async Task<Stream> GenerateKerjaReklamasiReceiptAsync(ReportReceiptDto model, int type)
        {
            var endpoint = "api/v1/report/reklamasi/kerja/receipt";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        public async Task<Stream> GenerateKerjaReklamasiPermitAsync(KerjaReklamasiGeneratePermitRequestDto model, int type)
        {
            var endpoint = "api/v1/report/reklamasi/kerja/permit";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        // Reklamasi (perpanjangan)
        public async Task<Stream> GeneratePerpanjanganKerjaReklamasiInvoiceAsync(ReportInvoiceDto model, int type)
        {
            var endpoint = "api/v1/report/reklamasi/perpanjangan/invoice";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        public async Task<Stream> GeneratePerpanjanganKerjaReklamasiReceiptAsync(ReportReceiptDto model, int type)
        {
            var endpoint = "api/v1/report/reklamasi/perpanjangan/receipt";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        public async Task<Stream> GeneratePerpanjanganKerjaReklamasiPermitAsync(KerjaReklamasiGeneratePermitRequestDto model, int type)
        {
            var endpoint = "api/v1/report/reklamasi/perpanjangan/permit";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        // KKPL
        public async Task<Stream> GenerateKerjaKerukReklamasiInvoiceAsync(ReportInvoiceDto model, int type)
        {
            var endpoint = "api/v1/report/keruk-reklamasi/kerja/invoice";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        public async Task<Stream> GenerateKerjaKerukReklamasiReceiptAsync(ReportReceiptDto model, int type)
        {
            var endpoint = "api/v1/report/keruk-reklamasi/kerja/receipt";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        public async Task<Stream> GenerateKerjaKerukReklamasiPermitAsync(KerjaKerukReklamasiGeneratePermitRequestDto model, int type)
        {
            var endpoint = "api/v1/report/keruk-reklamasi/kerja/permit";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        // KKPL (perpanjangan)
        public async Task<Stream> GeneratePerpanjanganKerjaKerukReklamasiInvoiceAsync(ReportInvoiceDto model, int type)
        {
            var endpoint = "api/v1/report/keruk-reklamasi/perpanjangan/invoice";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        public async Task<Stream> GeneratePerpanjanganKerjaKerukReklamasiReceiptAsync(ReportReceiptDto model, int type)
        {
            var endpoint = "api/v1/report/keruk-reklamasi/perpanjangan/receipt";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        public async Task<Stream> GeneratePerpanjanganKerjaKerukReklamasiPermitAsync(KerjaKerukReklamasiGeneratePermitRequestDto model, int type)
        {
            var endpoint = "api/v1/report/keruk-reklamasi/perpanjangan/permit";
            return await GenerateDocumentAsync(model, endpoint, type);
        }


        // bangun instalasi
        public async Task<Stream> GeneratePembangunanInstalasiPerairanInvoiceAsync(ReportInvoiceDto model, int type)
        {
            var endpoint = "api/v1/report/pba/pembangunan-instalasi/invoice";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        public async Task<Stream> GeneratePembangunanInstalasiPerairanReceiptAsync(ReportReceiptDto model, int type)
        {
            var endpoint = "api/v1/report/pba/pembangunan-instalasi/receipt";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        public async Task<Stream> GeneratePembangunanInstalasiPerairanPermitAsync(PembangunanInstalasiPerairanGeneratePermitRequestDto model, int type)
        {
            var endpoint = "api/v1/report/pba/pembangunan-instalasi/permit";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        // bongkar instalasi
        public async Task<Stream> GeneratePembongkaranInstalasiPerairanInvoiceAsync(ReportInvoiceDto model, int type)
        {
            var endpoint = "api/v1/report/pba/pembongkaran-instalasi/invoice";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        public async Task<Stream> GeneratePembongkaranInstalasiPerairanReceiptAsync(ReportReceiptDto model, int type)
        {
            var endpoint = "api/v1/report/pba/pembongkaran-instalasi/receipt";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        public async Task<Stream> GeneratePembongkaranInstalasiPerairanPermitAsync(PembongkaranInstalasiPerairanGeneratePermitRequestDto model, int type)
        {
            var endpoint = "api/v1/report/pba/pembongkaran-instalasi/permit";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        // pemanfaatan garis pantai
        public async Task<Stream> GeneratePemanfaatanGarisPantaiPermitAsync(PemanfaatanGarisPantaiGeneratePermitRequestDto model, int type)
        {
            var endpoint = "api/v1/report/garis-pantai/pemanfaatan/permit";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        // SUTT
        public async Task<Stream> GenerateSuttInvoiceAsync(ReportInvoiceDto model, int type)
        {
            var endpoint = "api/v1/report/pba/sutt/invoice";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        public async Task<Stream> GenerateSuttReceiptAsync(ReportReceiptDto model, int type)
        {
            var endpoint = "api/v1/report/pba/sutt/receipt";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        public async Task<Stream> GenerateSuttPermitAsync(SuttGeneratePermitRequestDto model, int type)
        {
            var endpoint = "api/v1/report/pba/sutt/permit";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        // jangka waktu pemanfaatan instalasi
        public async Task<Stream> GeneratePemanfaatanInstalasiPerairanInvoiceAsync(ReportInvoiceDto model, int type)
        {
            var endpoint = "api/v1/report/pba/pemanfaatan-instalasi/invoice";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        public async Task<Stream> GeneratePemanfaatanInstalasiPerairanReceiptAsync(ReportReceiptDto model, int type)
        {
            var endpoint = "api/v1/report/pba/pemanfaatan-instalasi/receipt";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        public async Task<Stream> GeneratePemanfaatanInstalasiPerairanPermitAsync(PemanfaatanInstalasiPerairanGeneratePermitRequestDto model, int type)
        {
            var endpoint = "api/v1/report/pba/pemanfaatan-instalasi/permit";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        // RSO
        public async Task<Stream> GenerateRsoInvoiceAsync(ReportInvoiceDto model, int type)
        {
            var endpoint = "api/v1/report/rso/invoice";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        public async Task<Stream> GenerateRsoReceiptAsync(ReportReceiptDto model, int type)
        {
            var endpoint = "api/v1/report/rso/receipt";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        public async Task<Stream> GenerateRsoPermitAsync(RsoGeneratePermitRequestDto model, int type)
        {
            var endpoint = "api/v1/report/rso/permit";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        // Eblanko
        public async Task<Stream> GenerateEblankoInvoiceAsync(ReportInvoiceDto model, int type)
        {
            var endpoint = "api/v1/report/eblanko/invoice";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        public async Task<Stream> GenerateEblankoReceiptAsync(ReportReceiptDto model, int type)
        {
            var endpoint = "api/v1/report/eblanko/receipt";
            return await GenerateDocumentAsync(model, endpoint, type);
        }
        public async Task<Stream> GenerateEblankoPermitAsync(EblankoGeneratePermitRequestDto model, int type)
        {
            var endpoint = "api/v1/report/eblanko/permit";
            return await GenerateDocumentAsync(model, endpoint, type);
        }

        public async Task<SignDocumentResponseDto> SignAsync(Stream document, SignDocumentRequestDto model)
        {
            var url = new Url($"{host}").AppendPathSegments("api", "v1", "esign", "sign");

            var formContent = new MultipartFormDataContent
            {
                { new StreamContent(document), "file", model.Path },
                { new StringContent(model.Path), "path" },
                { new StringContent(model.Nik), "nik" },
                { new StringContent(model.Passphrase), "passphrase" },
            };

            var request = new HttpRequestMessage(HttpMethod.Post, url.ToUri()) { Content = formContent };
            request.Headers.Add("X-API-KEY", apiKey);

            var response = await httpClient.SendAsync(request);
            response.EnsureSuccessStatusCode();
            var responseString = await response.Content.ReadAsStringAsync();
            return JsonConvert.DeserializeObject<SignDocumentResponseDto>(responseString);
        }

        public async Task<VerifyDocumentResponseDto> VerifyAsync(Stream document, VerifyDocumentRequestDto model)
        {
            var url = new Url($"{host}").AppendPathSegments("api", "v1", "esign", "verify");

            var formContent = new MultipartFormDataContent
            {
                { new StreamContent(document), "file", model.FileName },
                { new StringContent(model.FileName), "fileName" },
            };

            var request = new HttpRequestMessage(HttpMethod.Post, url.ToUri()) { Content = formContent };
            request.Headers.Add("X-API-KEY", apiKey);

            var response = await httpClient.SendAsync(request);
            response.EnsureSuccessStatusCode();
            var responseString = await response.Content.ReadAsStringAsync();
            return JsonConvert.DeserializeObject<VerifyDocumentResponseDto>(responseString);
        }

        private async Task<Stream> GenerateDocumentAsync<TDocumentDto>(TDocumentDto model, string endpoint, int type)
        {
            var url = new Url($"{host}")
               .AppendPathSegments(endpoint)
               .SetQueryParams(new { type = type });

            var settings = new JsonSerializerSettings { ReferenceLoopHandling = ReferenceLoopHandling.Ignore };
            var content = new StringContent(
                JsonConvert.SerializeObject(model, settings),
                Encoding.UTF8,
                "application/json"
            );

            var request = new HttpRequestMessage(HttpMethod.Post, url.ToUri()) { Content = content };
            request.Headers.Add("X-API-KEY", apiKey);

            var response = await httpClient.SendAsync(request);
            response.EnsureSuccessStatusCode();
            var responseStream = await response.Content.ReadAsStreamAsync();
            return responseStream;
        }
    }
}
