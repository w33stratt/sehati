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
using System.IO;
using System.Threading.Tasks;

namespace ServiceSehati.Services.Interfaces
{
    public interface IDocumentService
    {
        #region TERSUS
        Task<Stream> GeneratePembangunanTersusBeritaAcaraAsync(PembangunanTersusGenerateBeritaAcaraRequestDto model, int type);
        Task<Stream> GeneratePembangunanTersusInvoiceAsync(ReportInvoiceDto model, int type);
        Task<Stream> GeneratePembangunanTersusPermitAsync(PembangunanTersusGeneratePermitRequestDto model, int type);
        Task<Stream> GeneratePembangunanTersusReceiptAsync(ReportReceiptDto model, int type);

        Task<Stream> GeneratePengembanganTersusBeritaAcaraAsync(PengembanganTersusGenerateBeritaAcaraRequestDto model, int type);
        Task<Stream> GeneratePengembanganTersusInvoiceAsync(ReportInvoiceDto model, int type);
        Task<Stream> GeneratePengembanganTersusPermitAsync(PengembanganTersusGeneratePermitRequestDto model, int type);
        Task<Stream> GeneratePengembanganTersusReceiptAsync(ReportReceiptDto model, int type);

        Task<Stream> GeneratePengoperasianTersusBeritaAcaraAsync(PengoperasianTersusGenerateBeritaAcaraRequestDto model, int type);
        Task<Stream> GeneratePengoperasianTersusInvoiceAsync(ReportInvoiceDto model, int type);
        Task<Stream> GeneratePengoperasianTersusPermitAsync(PengoperasianTersusGeneratePermitRequestDto model, int type);
        Task<Stream> GeneratePengoperasianTersusReceiptAsync(ReportReceiptDto model, int type);

        Task<Stream> GeneratePerpanjanganPengoperasianTersusBeritaAcaraAsync(PerpanjanganPengoperasianTersusGenerateBeritaAcaraRequestDto model, int type);
        Task<Stream> GeneratePerpanjanganPengoperasianTersusInvoiceAsync(ReportInvoiceDto model, int type);
        Task<Stream> GeneratePerpanjanganPengoperasianTersusPermitAsync(PerpanjanganPengoperasianTersusGeneratePermitRequestDto model, int type);
        Task<Stream> GeneratePerpanjanganPengoperasianTersusReceiptAsync(ReportReceiptDto model, int type);

        Task<Stream> GeneratePerpanjanganPembangunanTersusBeritaAcaraAsync(PerpanjanganPembangunanTersusGenerateBeritaAcaraRequestDto model, int type);
        Task<Stream> GeneratePerpanjanganPembangunanTersusInvoiceAsync(ReportInvoiceDto model, int type);
        Task<Stream> GeneratePerpanjanganPembangunanTersusPermitAsync(PerpanjanganPembangunanTersusGeneratePermitRequestDto model, int type);
        Task<Stream> GeneratePerpanjanganPembangunanTersusReceiptAsync(ReportReceiptDto model, int type);

        Task<Stream> GeneratePerpanjanganPengembanganTersusBeritaAcaraAsync(PerpanjanganPengembanganTersusGenerateBeritaAcaraRequestDto model, int type);
        Task<Stream> GeneratePerpanjanganPengembanganTersusInvoiceAsync(ReportInvoiceDto model, int type);
        Task<Stream> GeneratePerpanjanganPengembanganTersusPermitAsync(PerpanjanganPengembanganTersusGeneratePermitRequestDto model, int type);
        Task<Stream> GeneratePerpanjanganPengembanganTersusReceiptAsync(ReportReceiptDto model, int type);

        Task<Stream> GeneratePenyesuaianTersusBeritaAcaraAsync(PenyesuaianTersusGenerateBeritaAcaraRequestDto model, int type);
        Task<Stream> GeneratePenyesuaianTersusInvoiceAsync(ReportInvoiceDto model, int type);
        Task<Stream> GeneratePenyesuaianTersusPermitAsync(PenyesuaianTersusGeneratePermitRequestDto model, int type);
        Task<Stream> GeneratePenyesuaianTersusReceiptAsync(ReportReceiptDto model, int type);
        #endregion

        #region TUKS
        Task<Stream> GeneratePembangunanTuksBeritaAcaraAsync(PembangunanTuksGenerateBeritaAcaraRequestDto model, int type);
        Task<Stream> GeneratePembangunanTuksInvoiceAsync(ReportInvoiceDto model, int type);
        Task<Stream> GeneratePembangunanTuksPermitAsync(PembangunanTuksGeneratePermitRequestDto model, int type);
        Task<Stream> GeneratePembangunanTuksReceiptAsync(ReportReceiptDto model, int type);

        Task<Stream> GeneratePengembanganTuksBeritaAcaraAsync(PengembanganTuksGenerateBeritaAcaraRequestDto model, int type);
        Task<Stream> GeneratePengembanganTuksInvoiceAsync(ReportInvoiceDto model, int type);
        Task<Stream> GeneratePengembanganTuksPermitAsync(PengembanganTuksGeneratePermitRequestDto model, int type);
        Task<Stream> GeneratePengembanganTuksReceiptAsync(ReportReceiptDto model, int type);

        Task<Stream> GeneratePengoperasianTuksBeritaAcaraAsync(PengoperasianTuksGenerateBeritaAcaraRequestDto model, int type);
        Task<Stream> GeneratePengoperasianTuksInvoiceAsync(ReportInvoiceDto model, int type);
        Task<Stream> GeneratePengoperasianTuksPermitAsync(PengoperasianTuksGeneratePermitRequestDto model, int type);
        Task<Stream> GeneratePengoperasianTuksReceiptAsync(ReportReceiptDto model, int type);

        Task<Stream> GeneratePerpanjanganPengoperasianTuksBeritaAcaraAsync(PerpanjanganPengoperasianTuksGenerateBeritaAcaraRequestDto model, int type);
        Task<Stream> GeneratePerpanjanganPengoperasianTuksInvoiceAsync(ReportInvoiceDto model, int type);
        Task<Stream> GeneratePerpanjanganPengoperasianTuksPermitAsync(PerpanjanganPengoperasianTuksGeneratePermitRequestDto model, int type);
        Task<Stream> GeneratePerpanjanganPengoperasianTuksReceiptAsync(ReportReceiptDto model, int type);

        Task<Stream> GeneratePerpanjanganPembangunanTuksBeritaAcaraAsync(PerpanjanganPembangunanTuksGenerateBeritaAcaraRequestDto model, int type);
        Task<Stream> GeneratePerpanjanganPembangunanTuksInvoiceAsync(ReportInvoiceDto model, int type);
        Task<Stream> GeneratePerpanjanganPembangunanTuksPermitAsync(PerpanjanganPembangunanTuksGeneratePermitRequestDto model, int type);
        Task<Stream> GeneratePerpanjanganPembangunanTuksReceiptAsync(ReportReceiptDto model, int type);

        Task<Stream> GeneratePerpanjanganPengembanganTuksBeritaAcaraAsync(PerpanjanganPengembanganTuksGenerateBeritaAcaraRequestDto model, int type);
        Task<Stream> GeneratePerpanjanganPengembanganTuksInvoiceAsync(ReportInvoiceDto model, int type);
        Task<Stream> GeneratePerpanjanganPengembanganTuksPermitAsync(PerpanjanganPengembanganTuksGeneratePermitRequestDto model, int type);
        Task<Stream> GeneratePerpanjanganPengembanganTuksReceiptAsync(ReportReceiptDto model, int type);

        Task<Stream> GeneratePenyesuaianTuksBeritaAcaraAsync(PenyesuaianTuksGenerateBeritaAcaraRequestDto model, int type);
        Task<Stream> GeneratePenyesuaianTuksInvoiceAsync(ReportInvoiceDto model, int type);
        Task<Stream> GeneratePenyesuaianTuksPermitAsync(PenyesuaianTuksGeneratePermitRequestDto model, int type);
        Task<Stream> GeneratePenyesuaianTuksReceiptAsync(ReportReceiptDto model, int type);
        #endregion TUKS

        Task<Stream> GenerateSiukakEvaluationInvoiceAsync(ReportInvoiceDto model, int type);
        Task<Stream> GenerateSiukakEvaluationReceiptAsync(ReportReceiptDto model, int type);
        Task<Stream> GenerateSiukakInvoiceAsync(ReportInvoiceDto model, int type);
        Task<Stream> GenerateSiukakReceiptAsync(ReportReceiptDto model, int type);
        Task<Stream> GenerateSiukakPermitAsync(SiukakGeneratePermitRequestDto model, int type);

        Task<Stream> GenerateSalvageInvoiceAsync(ReportInvoiceDto model, int type);
        Task<Stream> GenerateSalvagePermitAsync(SalvageGeneratePermitRequestDto model, int type);
        Task<Stream> GenerateSalvageReceiptAsync(ReportReceiptDto model, int type);

        Task<Stream> GenerateKerjaKerukInvoiceAsync(ReportInvoiceDto model, int type);
        Task<Stream> GenerateKerjaKerukPermitAsync(KerjaKerukGeneratePermitRequestDto model, int type);
        Task<Stream> GenerateKerjaKerukReceiptAsync(ReportReceiptDto model, int type);

        // Keruk (perpanjangan)
        Task<Stream> GeneratePerpanjanganKerjaKerukInvoiceAsync(ReportInvoiceDto model, int type);
        Task<Stream> GeneratePerpanjanganKerjaKerukPermitAsync(KerjaKerukGeneratePermitRequestDto model, int type);
        Task<Stream> GeneratePerpanjanganKerjaKerukReceiptAsync(ReportReceiptDto model, int type);

        // reklamasi
        Task<Stream> GenerateKerjaReklamasiInvoiceAsync(ReportInvoiceDto model, int type);
        Task<Stream> GenerateKerjaReklamasiPermitAsync(KerjaReklamasiGeneratePermitRequestDto model, int type);
        Task<Stream> GenerateKerjaReklamasiReceiptAsync(ReportReceiptDto model, int type);

        // Reklamasi (perpanjangan)
        Task<Stream> GeneratePerpanjanganKerjaReklamasiInvoiceAsync(ReportInvoiceDto model, int type);
        Task<Stream> GeneratePerpanjanganKerjaReklamasiPermitAsync(KerjaReklamasiGeneratePermitRequestDto model, int type);
        Task<Stream> GeneratePerpanjanganKerjaReklamasiReceiptAsync(ReportReceiptDto model, int type);

        // pemanfaatan garis pantai
        Task<Stream> GeneratePemanfaatanGarisPantaiPermitAsync(PemanfaatanGarisPantaiGeneratePermitRequestDto model, int type);

        // KKPL
        Task<Stream> GenerateKerjaKerukReklamasiInvoiceAsync(ReportInvoiceDto model, int type);
        Task<Stream> GenerateKerjaKerukReklamasiPermitAsync(KerjaKerukReklamasiGeneratePermitRequestDto model, int type);
        Task<Stream> GenerateKerjaKerukReklamasiReceiptAsync(ReportReceiptDto model, int type);

        // KKPL (perpanjangan)
        Task<Stream> GeneratePerpanjanganKerjaKerukReklamasiInvoiceAsync(ReportInvoiceDto model, int type);
        Task<Stream> GeneratePerpanjanganKerjaKerukReklamasiPermitAsync(KerjaKerukReklamasiGeneratePermitRequestDto model, int type);
        Task<Stream> GeneratePerpanjanganKerjaKerukReklamasiReceiptAsync(ReportReceiptDto model, int type);

        // bangun instalasi
        Task<Stream> GeneratePembangunanInstalasiPerairanInvoiceAsync(ReportInvoiceDto model, int type);
        Task<Stream> GeneratePembangunanInstalasiPerairanPermitAsync(PembangunanInstalasiPerairanGeneratePermitRequestDto model, int type);
        Task<Stream> GeneratePembangunanInstalasiPerairanReceiptAsync(ReportReceiptDto model, int type);

        // bongkar instalasi
        Task<Stream> GeneratePembongkaranInstalasiPerairanInvoiceAsync(ReportInvoiceDto model, int type);
        Task<Stream> GeneratePembongkaranInstalasiPerairanPermitAsync(PembongkaranInstalasiPerairanGeneratePermitRequestDto model, int type);
        Task<Stream> GeneratePembongkaranInstalasiPerairanReceiptAsync(ReportReceiptDto model, int type);

        // SUTT
        Task<Stream> GenerateSuttInvoiceAsync(ReportInvoiceDto model, int type);
        Task<Stream> GenerateSuttPermitAsync(SuttGeneratePermitRequestDto model, int type);
        Task<Stream> GenerateSuttReceiptAsync(ReportReceiptDto model, int type);

        // jangka waktu pemanfaatan instalasi
        Task<Stream> GeneratePemanfaatanInstalasiPerairanInvoiceAsync(ReportInvoiceDto model, int type);
        Task<Stream> GeneratePemanfaatanInstalasiPerairanPermitAsync(PemanfaatanInstalasiPerairanGeneratePermitRequestDto model, int type);
        Task<Stream> GeneratePemanfaatanInstalasiPerairanReceiptAsync(ReportReceiptDto model, int type);

        // RSO
        Task<Stream> GenerateRsoInvoiceAsync(ReportInvoiceDto model, int type);
        Task<Stream> GenerateRsoReceiptAsync(ReportReceiptDto model, int type);
        Task<Stream> GenerateRsoPermitAsync(RsoGeneratePermitRequestDto model, int type);

        // EBLANKO
        Task<Stream> GenerateEblankoInvoiceAsync(ReportInvoiceDto model, int type);
        Task<Stream> GenerateEblankoReceiptAsync(ReportReceiptDto model, int type);
        Task<Stream> GenerateEblankoPermitAsync(EblankoGeneratePermitRequestDto model, int type);

        Task<SignDocumentResponseDto> SignAsync(Stream document, SignDocumentRequestDto model);
        Task<VerifyDocumentResponseDto> VerifyAsync(Stream document, VerifyDocumentRequestDto model);
    }
}
