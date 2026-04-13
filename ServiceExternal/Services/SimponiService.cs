using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using Model.Simponi;
using ServiceExternal.Helpers;
using ServiceSehati.Services;
using System.Collections.Generic;
using System.ServiceModel;
using System.Threading.Tasks;

namespace ServiceExternal.Services
{
    public class SimponiService : ISimponiService
    {
        private readonly SimponiBRI_ServiceClient client;
        private readonly ILogger<SimponiService> logger;

        public SimponiService(
            IConfiguration configuration,
            ILogger<SimponiService> logger)
        {
            this.logger = logger;

            var host = configuration["Simponi:Soap:Host"];
            var username = configuration["Simponi:Soap:Username"];
            var password = configuration["Simponi:Soap:Password"];
            var environment = configuration.GetValue<string>("Environment") ?? "Development";

            var binding = new BasicHttpBinding(BasicHttpSecurityMode.Transport);
            var endpointAddress = new EndpointAddress(host);
            client = new SimponiBRI_ServiceClient(binding, endpointAddress);

            if (environment == "Development")
                client.Endpoint.EndpointBehaviors.Add(new SoapMessageInspectionBehavior(logger));

            if (!string.IsNullOrWhiteSpace(username))
            {
                client.ClientCredentials.Windows.ClientCredential.Domain = host;
                client.ClientCredentials.Windows.ClientCredential.UserName = username;
                client.ClientCredentials.Windows.ClientCredential.Password = password;
            }
        }

        public async Task<KemenhubSimponiPaymentRequestResponseDto> GenerateBillingAsync(KemenhubSimponiPaymentRequestDto model)
        {
            var request = SerializePaymentRequest(model);
            var response = await client.PaymentRequestAsync(request);
            var result = DeserializePaymentResponse(response);
            return result;
        }

        public async Task<KemenhubSimponiBillingStatusResponseDto> GetBillingStatusAsync(KemenhubSimponiBillingStatusRequestDto model)
        {
            var request = SerializeBillingStatusRequest(model);
            var response = await client.BillingStatusAsync(request);
            var result = DeserializeBillingStatusResponse(response);
            return result;
        }

        private PaymentRequestType SerializePaymentRequest(KemenhubSimponiPaymentRequestDto model)
        {
            var paymentDetailTypes = new List<PaymentDetailType>();

            foreach (var paymentDetail in model.PaymentDetails)
            {
                var paymentDetailType = new PaymentDetailType
                {
                    ItemsElementName = [
                        ItemsChoiceType.NamaWajibBayar,
                        ItemsChoiceType.KodeTarifSimponi,
                        ItemsChoiceType.KodePPSimponi,
                        ItemsChoiceType.KodeAkun,
                        ItemsChoiceType.TarifPNBP,
                        ItemsChoiceType.Volume,
                        ItemsChoiceType.Satuan,
                        ItemsChoiceType.TotalTarifPerRecord
                    ],
                    Items = [
                        paymentDetail.NamaWajibBayar,
                        paymentDetail.KodeTarifSimponi,
                        paymentDetail.KodePPSimponi,
                        paymentDetail.KodeAkun,
                        paymentDetail.TarifPNBP,
                        paymentDetail.Volume,
                        paymentDetail.Satuan,
                        paymentDetail.TotalTarifPerRecord
                    ]
                };

                paymentDetailTypes.Add(paymentDetailType);
            }

            var result = new PaymentRequestType
            {
                appsId = "031",
                invoiceNo = model.NoInvoice,
                routeId = "001",
                data = new requestDataType()
                {
                    PaymentHeader = new PaymentHeaderType
                    {
                        TrxId = "",
                        ExpiredDate = model.ExpiredDate,
                        DateSent = model.DateSent,
                        KodeKL = model.KodeKL,
                        KodeEselon1 = model.KodeEselon1,
                        KodeSatker = model.KodeSatker,
                        JenisPNBP = model.JenisPNBP,
                        KodeMataUang = model.KodeMataUang,
                        TotalNominalBilling = model.TotalNominalBilling,
                        NamaWajibBayar = model.NamaWajibBayar,
                        NpwpWajibBayar = model.NpwpWajibBayar,
                        NikWajibBayar = model.NikWajibBayar
                    },
                    PaymentDetails = [.. paymentDetailTypes],
                }
            };

            return result;
        }

        private KemenhubSimponiPaymentRequestResponseDto DeserializePaymentResponse(PaymentResponse paymentResponse)
        {
            var response = paymentResponse?.PaymentResponse1?.response;
            var simponiData = response?.simponiData;

            var result = new KemenhubSimponiPaymentRequestResponseDto
            {
                Code = response.code,
                Message = response.message
            };

            if (simponiData != null)
            {
                result.SimponiData = new KemenhubSimponiPaymentRequestResponseDataDto
                {
                    SimponiTrxId = simponiData.SimponiTrxId,
                    KodeBillingSimponi = simponiData.KodeBillingSimponi,
                    Date = simponiData.Date,
                    ExpiredDate = simponiData.ExpiredDate,
                    NoInvoice = paymentResponse?.PaymentResponse1?.invoiceNo
                };
            }

            return result;
        }

        private BillingStatusRequestType SerializeBillingStatusRequest(KemenhubSimponiBillingStatusRequestDto model)
        {
            var result = new BillingStatusRequestType
            {
                appsId = "031",
                TrxId = "",
                invoiceNo = model.NoInvoice,
                routeId = "001",
                KodeKL = model.KodeKL,
                KodeBillingSimponi = model.KodeBillingSimponi,
                KodeEselon1 = model.KodeEselon1,
                KodeSatker = model.KodeSatker,
            };

            return result;
        }

        private KemenhubSimponiBillingStatusResponseDto DeserializeBillingStatusResponse(BillingStatusResponse billingStatusResponse)
        {
            var response = billingStatusResponse?.BillingStatusResponse1;
            var requestData = response?.RequestData;
            var responseData = response?.ResponseData;

            var result = new KemenhubSimponiBillingStatusResponseDto
            {
                ResponseCode = response.ResponseCode,
                ResponseMessage = response.ResponseMessage,
                RequestData = new KemenhubSimponiBillingStatusRequestDataDto
                {
                    AppsId = requestData.appsId,
                    InvoiceNo = requestData.invoiceNo,
                    RouteId = requestData.routeId,
                    TrxId = requestData.TrxId,
                    KodeKL = requestData.KodeKL,
                    KodeSatker = requestData.KodeSatker,
                    KodeEselon1 = requestData.KodeEselon1,
                    KodeBillingSimponi = requestData.KodeBillingSimponi
                },
                ResponseData = new KemenhubSimponiBillingStatusResponseDataDto
                {
                    SimponiTrxId = responseData.SimponiTrxId,
                    Ntb = responseData.NTB,
                    Ntpn = responseData.NTPN,
                    TrxDate = responseData.TrxDate,
                    BankPersepsi = responseData.BankPersepsi,
                    ChannelPembayaran = responseData.ChannelPembayaran,
                    TanggalBuku = responseData.TanggalBuku
                }
            };

            return result;
        }
    }
}
