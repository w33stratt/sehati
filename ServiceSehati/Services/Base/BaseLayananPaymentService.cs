using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using MicrovacWebCore.Exceptions;
using Model;
using Model.Interfaces;
using Model.Layanan;
using Model.Simponi;
using ServiceSehati.Data;
using ServiceSehati.Helpers;
using ServiceSehati.Services.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Linq.Dynamic.Core;
using System.Threading.Tasks;

namespace ServiceSehati.Services.Base;

public class BaseLayananPaymentService<TModel, TBillingEntity> : ILayananPaymentService<TModel, TBillingEntity>
    where TModel : class, IModel<long>, IHasPayment, IHasCompany, IHasBillings<TModel, TBillingEntity>, new()
    where TBillingEntity : class, IModel<long>, ILayananBilling<TModel, long>
{
    private readonly SehatiDbContext dbContext;
    private readonly ILogger<BaseLayananPaymentService<TModel, TBillingEntity>> logger;
    private readonly ISimponiService simponiService;
    public LayananType LayananType { get; set; }

    public BaseLayananPaymentService(
        SehatiDbContext dbContext,
        ILogger<BaseLayananPaymentService<TModel, TBillingEntity>> logger,
        ISimponiService simponiService
        )
    {
        this.dbContext = dbContext;
        this.logger = logger;
        this.simponiService = simponiService;
    }


    public async Task<Payment> GenerateLayananPaymentAsync(TModel model, DateTime utcNow, LayananTariffType? tariffType = null)
    {
        return await GenerateLayananPaymentAsync(model.Payment, utcNow, tariffType);
    }

    public async Task<Payment> GenerateLayananPaymentAsync(Payment model, DateTime utcNow, LayananTariffType? tariffType = null)
    {
        return await GeneratePaymentAsync(model, LayananType, utcNow, tariffType);
    }

    public KemenhubSimponiPaymentRequestDto GenerateLayananPaymentRequest(TModel model, DateTime utcNow)
    {
        var payment = model.Payment;
        var company = model.Owner; // SEND BILLING TO OWNER
        var subjectName = string.Format(GetSubjectNameFormat(), company.Name);
        subjectName = subjectName.Substring(0, Math.Min(subjectName.Length, 49)); // TRUNCATE TO 50 CHAR

        var request = GeneratePaymentRequest(payment, subjectName, company.Npwp, null, utcNow);
        return request;
    }

    public KemenhubSimponiPaymentRequestDto GenerateLayananPaymentRequest(TModel model, string name, string npwp, DateTime utcNow)
    {
        var payment = model.Payment;
        var subjectName = string.Format(GetSubjectNameFormat(), name);
        subjectName = subjectName.Substring(0, Math.Min(subjectName.Length, 49)); // TRUNCATE TO 50 CHAR

        var request = GeneratePaymentRequest(payment, subjectName, npwp, null, utcNow);
        return request;
    }

    public virtual async Task<Payment> GeneratePaymentAsync(Payment model, LayananType layananType, DateTime utcNow, LayananTariffType? tariffType)
    {
        var tariffsQuery = dbContext.Set<LayananTariff>()
            .Include(e => e.Tariff)
            .Where(e => e.Type == layananType);

        if (tariffType != null)
            tariffsQuery = tariffsQuery.Where(e => e.TariffType == tariffType);

        var tariffs = await tariffsQuery
            .Select(e => e.Tariff)
            .ToListAsync();

        var firstTariff = tariffs.First();

        Payment payment;
        if (model == null)
        {
            payment = new Payment();
            payment.FirstDate = utcNow;
        }
        else
        {
            payment = model;
        }

        payment.Date = utcNow;
        payment.EchelonCode = firstTariff.EchelonCode;
        payment.SatkerCode = firstTariff.SatkerCode;
        payment.PnbpType = firstTariff.PnbpType;
        payment.CurrencyCode = firstTariff.CurrencyCode;

        var details = new List<PaymentDetail>();
        foreach (var tariff in tariffs)
        {
            var detail = new PaymentDetail
            {
                Id = 0,
                Volume = 1,
                FkPaymentId = payment.Id,
                Tariff = tariff,
                FkTariffId = tariff.Id,
                Unit = tariff.Unit
            };

            detail.Total = detail.Volume * tariff.Nominal.Value;
            details.Add(detail);
        }

        payment.PaymentDetails = details;
        payment.Total = details.Sum(e => e.Total);

        // Calculate fine
        var (_, fineCount) = GetExpiredDateAndFineCount(payment, utcNow);
        var fine = GetFine(payment, fineCount);
        payment.FineCount = fineCount;
        payment.FineAmount = fine;

        return payment;
    }

    public virtual KemenhubSimponiPaymentRequestDto GeneratePaymentRequest(Payment payment, string subjectName, string subjectNpwp, string subjectNik, DateTime utcNow)
    {
        var requestPaymentDetails = new List<KemenhubSimponiPaymentRequestDetailDto>();
        foreach (var paymentDetail in payment.PaymentDetails)
        {
            requestPaymentDetails.Add(
                new KemenhubSimponiPaymentRequestDetailDto()
                {
                    NamaWajibBayar = subjectName,
                    KodeTarifSimponi = paymentDetail.Tariff.Code,
                    KodePPSimponi = paymentDetail.Tariff.PpCode,
                    KodeAkun = paymentDetail.Tariff.AccountCode,
                    TarifPNBP = paymentDetail.Tariff.Nominal.Value,
                    Volume = (long)Math.Round(paymentDetail.Volume),
                    Satuan = string.IsNullOrWhiteSpace(paymentDetail.Unit) ? paymentDetail.Tariff.Unit : paymentDetail.Unit,
                    TotalTarifPerRecord = (long)Math.Round(paymentDetail.Total)
                }
            );
        }

        // Calculate fine and insert to first payment detail
        var (expiredDate, fineCount) = GetExpiredDateAndFineCount(payment, utcNow);
        var fine = GetFine(payment, fineCount);
        var firstRequestPaymentDetail = requestPaymentDetails.First();
        firstRequestPaymentDetail.TotalTarifPerRecord = (long)Math.Round(firstRequestPaymentDetail.TotalTarifPerRecord + fine);

        var request = new KemenhubSimponiPaymentRequestDto()
        {
            DateSent = SimponiHelper.SerializeSimponiDate(utcNow),
            ExpiredDate = SimponiHelper.SerializeSimponiDate(expiredDate),
            KodeEselon1 = payment.EchelonCode,
            KodeSatker = payment.SatkerCode,
            KodeKL = "022",
            JenisPNBP = payment.PnbpType,
            KodeMataUang = payment.CurrencyCode,
            TotalNominalBilling = requestPaymentDetails.Sum(e => e.TotalTarifPerRecord),
            NamaWajibBayar = subjectName,
            NpwpWajibBayar = subjectNpwp ?? "999999999999999", // 15 digit
            NikWajibBayar = subjectNik ?? "9999999999999999", // 16 digit
            PaymentDetails = requestPaymentDetails
        };

        request.TotalNominalBilling = (long)Math.Round(request.TotalNominalBilling + fine);

        return request;
    }

    public virtual SimponiBilling GenerateSimponiBilling(Payment payment, KemenhubSimponiPaymentRequestResponseDto model)
    {
        var billing = new SimponiBilling()
        {
            Id = 0,
            Code = model.SimponiData.KodeBillingSimponi,
            InvoiceNumber = model.SimponiData.NoInvoice,
            EchelonCode = payment.EchelonCode,
            SatkerCode = payment.SatkerCode,
            Date = SimponiHelper.DeserializeSimponiDate(model.SimponiData.Date),
            ExpiredDate = SimponiHelper.DeserializeSimponiDate(model.SimponiData.ExpiredDate),
            PaidDate = null,
            TrxId = model.SimponiData.SimponiTrxId,
            StatusCode = BillingResponseCode.NotPaid,
            StatusMessage = "",
            IsManual = false,
            JobCancellationDate = null
        };

        return billing;
    }

    public virtual async Task<SimponiBilling> SendLayananBillingAsync(Payment payment, KemenhubSimponiPaymentRequestDto model)
    {
        var response = await simponiService.GenerateBillingAsync(model);
        if (response.Code != BillingResponseCode.Success)
            throw new BadRequestException(response.Message);
        var billing = GenerateSimponiBilling(payment, response);
        return billing;
    }

    public virtual async Task<KemenhubSimponiBillingStatusResponseDto> GetBillingStatusAsync(string simponiBillingCode)
    {
        var billing = await dbContext.Set<SimponiBilling>()
            .Where(e => e.Code == simponiBillingCode)
            .AsNoTracking()
            .FirstAsync();

        var billingStatus = await simponiService.GetBillingStatusAsync(new KemenhubSimponiBillingStatusRequestDto
        {
            KodeEselon1 = billing.EchelonCode,
            KodeKL = "022",
            KodeSatker = billing.SatkerCode,
            KodeBillingSimponi = billing.Code,
            NoInvoice = billing.InvoiceNumber
        });

        return billingStatus;
    }

    public virtual async Task UpdateBillingStatusAsync(KemenhubSimponiBillingStatusResponseDto model)
    {
        var billing = await dbContext.Set<SimponiBilling>()
            .Where(e => e.Code == model.RequestData.KodeBillingSimponi && e.FkPaymentId != null)
            .FirstAsync();

        if (billing.PaidDate != null)
        {
            logger.LogInformation("Billing {@Code} already paid on {@PaidDate}", billing.Code, billing.PaidDate);
            return;
        }

        billing.TrxId = model.RequestData.TrxId;
        billing.StatusCode = model.ResponseCode;
        billing.StatusMessage = model.ResponseMessage;
        billing.Ntb = model.ResponseData.Ntb;
        billing.Ntpn = model.ResponseData.Ntpn;
        billing.PaidDate = SimponiHelper.DeserializeSimponiDate(model.ResponseData.TrxDate);
        billing.BankPerception = model.ResponseData.BankPersepsi;
        billing.PaymentChannel = model.ResponseData.ChannelPembayaran;
        billing.BookDate = SimponiHelper.DeserializeNullableSimponiDate(model.ResponseData.TanggalBuku);
        billing.TrxDate = billing.PaidDate;

        dbContext.Update(billing);
        await dbContext.SaveChangesAsync();
    }

    public virtual (DateTime, int) GetExpiredDateAndFineCount(Payment payment, DateTime utcNow)
    {
        var expiredDate = payment.FirstDate.Value.AddDays(7);
        var fineCount = 0;

        var differenceInSeconds = (utcNow - payment.FirstDate.Value).TotalSeconds;
        if (differenceInSeconds > 604800) // 7 days in seconds
        {
            var differenceInMonths = DateTimeSpan.Compare(expiredDate, utcNow).Months;
            expiredDate = expiredDate.AddMonths(differenceInMonths + 1);
            fineCount = differenceInMonths + 1;
        }

        //var expiredDate = payment.FirstDate.Value.AddMinutes(10);
        //var fineCount = 0;

        //var differenceInSeconds = (utcNow - payment.FirstDate.Value).TotalSeconds;
        //if (differenceInSeconds > 600) // 5 minutes in seconds
        //{
        //    var differenceIn10MinuteInterval = (DateTimeSpan.Compare(expiredDate, utcNow).Minutes / 10);
        //    expiredDate = expiredDate.AddMinutes((differenceIn10MinuteInterval + 1) * 10);
        //    fineCount = differenceIn10MinuteInterval + 1;
        //}

        return (expiredDate, fineCount);
    }

    public virtual decimal GetFine(Payment payment, int fineCount)
    {
        return payment.Total * Math.Min(fineCount, 24) * new decimal(0.02);
    }

    public virtual string GetSubjectNameFormat()
    {
        switch (LayananType)
        {
            case LayananType.PembangunanTersus:
                return "SIK2-{0}";
            case LayananType.PengembanganTersus:
                return "SIK3-{0}";
            case LayananType.PerpanjanganPengoperasianTersus:
                return "SIK2-{0}";
            case LayananType.PerpanjanganPembangunanTersus:
                return "SIK2-{0}";
            case LayananType.PerpanjanganPengembanganTersus:
                return "SIK2-{0}";
            case LayananType.PenyesuaianTersus:
                return "SIK3-{0}";

            case LayananType.PembangunanTuks:
                return "SIK4-{0}";
            case LayananType.PengembanganTuks:
                return "SIK4-{0}";
            case LayananType.PerpanjanganPengoperasianTuks:
                return "SIK4-{0}";
            case LayananType.PerpanjanganPembangunanTuks:
                return "SIK4-{0}";
            case LayananType.PerpanjanganPengembanganTuks:
                return "SIK4-{0}";
            case LayananType.PenyesuaianTuks:
                return "SIK4-{0}";

            case LayananType.Salvage:
                return "salvage-{0}";
            case LayananType.KerjaKeruk:
                return "SIK5-{0}";
            case LayananType.PerpanjanganKerjaKeruk:
                return "SIK5-{0}";
            case LayananType.KerjaReklamasi:
                return "SIK6-{0}";
            case LayananType.PerpanjanganKerjaReklamasi:
                return "SIK6-{0}";
            case LayananType.KerjaKerukReklamasi:
                return "DN-KERUKREKLAMASI-KJ-{0}";
            case LayananType.PerpanjanganKerjaKerukReklamasi:
                return "DN-KERUKREKLAMASI-PJ-{0}";
            case LayananType.PembangunanInstalasiPerairan:
                return "DN-PBA-PEMBANGUNAN-{0}";
            case LayananType.PembongkaranInstalasiPerairan:
                return "DN-PBA-PEMBONGKARAN-{0}";
            case LayananType.Sutt:
                return "DN-PBA-SUTT-{0}";
            case LayananType.PemanfaatanInstalasiPerairan:
                return "DN-PBA-PERPANJANGAN-{0}";
            case LayananType.Siukak:
                return "DN-SIUKAK-{0}";
            case LayananType.Rso:
                return "SIK10-{0}";
            case LayananType.Eblanko:
                return "DN-EBLANKO-{0}";
            default:
                throw new NotImplementedException("Invalid subject name format.");
        }
    }

    public virtual async Task<string> GetInvoiceNumberAsync(string satkerCode, int year)
    {
        var counter = await dbContext.Set<BillingCounter>()
            .Where(e => e.SatuanKerjaCode == satkerCode && e.Year == year)
            .FirstOrDefaultAsync();

        if (counter == null)
        {
            counter = new BillingCounter
            {
                SatuanKerjaCode = satkerCode,
                Year = year,
                Counter = 0
            };

            dbContext.Add(counter);
            await dbContext.SaveChangesAsync();
        }

        counter.Counter += 1;

        var saved = false;
        while (!saved)
        {
            try
            {
                dbContext.Update(counter);
                await dbContext.SaveChangesAsync();
                saved = true;
            }
            catch (DbUpdateConcurrencyException ex)
            {
                HandleCounterConcurrencyException(ex);
            }
        }

        return string.Format("{0}{1}{2}", satkerCode, counter.Year, counter.Counter.ToString("0000000"));
    }

    protected virtual void HandleCounterConcurrencyException(DbUpdateConcurrencyException ex)
    {
        foreach (var entry in ex.Entries)
        {
            if (entry.Entity is BillingCounter)
            {
                var proposedValues = entry.CurrentValues;
                var databaseValues = entry.GetDatabaseValues();
                var originalValues = entry.OriginalValues;

                foreach (var property in proposedValues.Properties)
                {
                    var proposedValue = proposedValues[property];
                    var databaseValue = databaseValues[property];
                    var originalValue = originalValues[property];

                    if (property.Name == "Counter")
                    {
                        var newValue = (long)databaseValue + (long)proposedValue - (long)originalValue;
                        proposedValues[property] = newValue;
                    }
                }

                // Refresh original values to bypass next concurrency check
                entry.OriginalValues.SetValues(databaseValues);
            }
            else
            {
                throw new NotSupportedException(
                    "Don't know how to handle concurrency conflicts for "
                    + entry.Metadata.Name);
            }
        }
    }
}
