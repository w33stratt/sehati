using MicrovacWebCore;
using Model;
using Model.Interfaces;
using Model.Layanan;
using Model.Simponi;
using System;
using System.Threading.Tasks;

namespace ServiceSehati.Services.Interfaces;

public interface ILayananPaymentService<TModel, TBillingEntity>
    where TModel : class, IModel<long>, IHasPayment, IHasCompany, IHasBillings<TModel, TBillingEntity>, new()
    where TBillingEntity : class, IModel<long>, ILayananBilling<TModel, long>
{
    public LayananType LayananType { get; set; }    
    public Task<Payment> GenerateLayananPaymentAsync(TModel model, DateTime utcNow, LayananTariffType? tariffType = null);
    public Task<Payment> GenerateLayananPaymentAsync(Payment model, DateTime utcNow, LayananTariffType? tariffType = null);
    public KemenhubSimponiPaymentRequestDto GenerateLayananPaymentRequest(TModel model, DateTime utcNow);
    public KemenhubSimponiPaymentRequestDto GenerateLayananPaymentRequest(TModel model, string name, string npwp, DateTime utcNow);
    public Task<Payment> GeneratePaymentAsync(Payment model, LayananType layananType, DateTime utcNow, LayananTariffType? tariffType);
    public KemenhubSimponiPaymentRequestDto GeneratePaymentRequest(Payment payment, string subjectName, string subjectNpwp, string subjectNik, DateTime utcNow);
    public Task<SimponiBilling> SendLayananBillingAsync(Payment payment, KemenhubSimponiPaymentRequestDto model);    
    public SimponiBilling GenerateSimponiBilling(Payment payment, KemenhubSimponiPaymentRequestResponseDto model);
    public Task<KemenhubSimponiBillingStatusResponseDto> GetBillingStatusAsync(string simponiBillingCode);
    public Task UpdateBillingStatusAsync(KemenhubSimponiBillingStatusResponseDto model);
    public (DateTime, int) GetExpiredDateAndFineCount(Payment payment, DateTime utcNow);
    public decimal GetFine(Payment payment, int fineCount);
    public string GetSubjectNameFormat();
    Task<string> GetInvoiceNumberAsync(string satkerCode, int year);    
}
