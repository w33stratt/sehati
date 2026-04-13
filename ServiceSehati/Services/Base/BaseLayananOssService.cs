using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using MicrovacWebCore.Exceptions;
using Model;
using Model.Layanan;
using Model.Oss;
using Model.Oss.Dto;
using ServiceSehati.Data;
using ServiceSehati.Services.Interfaces;
using System;
using System.Threading.Tasks;

namespace ServiceSehati.Services.Base;

public class BaseLayananOssService<TModel> : ILayananOssService<TModel>
	where TModel : class, IModel<long>, ILayananOss, new()
{
	protected readonly SehatiDbContext dbContext;
	protected readonly ILogger<BaseLayananOssService<TModel>> logger;
	protected readonly IOssService ossService;
    protected readonly string environment;

	public BaseLayananOssService(
		SehatiDbContext dbContext,
		ILogger<BaseLayananOssService<TModel>> logger,
		IOssService ossService,
        IConfiguration configuration
		)
	{
		this.dbContext = dbContext;
		this.logger = logger;
		this.ossService = ossService;
        this.environment = configuration.GetValue<string>("Environment") ?? "Development";
    }

	public async Task<SendLicenseResponseDto> SendLicenseAsync(TModel model, string nib, Employee signer, string fileUrl, bool isGetNumber)
	{
        var totalMonthsDuration = (model.PermitExpiredDate.Value.Year * 12 + model.PermitExpiredDate.Value.Month) - (model.PermitDate.Value.Year * 12 + model.PermitDate.Value.Month);

        Employee signerEmployee = signer;
        if (signer == null)
            signerEmployee = new Employee() { Name = "Pegawai", Nip = "999999999", StructuralPosition = "Pegawai" };

        var data = new SendLicenseRequestDataDto
		{
			Nib = nib,
			ProductId = "-",
			ProjectId = model.OssProjectId,
			OssId = model.OssId,
			LicenseId = model.OssLicenseId,
			LicenseCode = model.OssLicenseCode,
			RegionId = model.OssRegionId,
			Authority = "00",
			LicenseNumber = isGetNumber ? model.Id.ToString() : model.OssLicenseNumber,
			LicenseDate = model.PermitDate,
			LicenseExpiredDate = model.PermitExpiredDate,
			SignerName = signerEmployee.Name,
			SignerNip = signerEmployee.Nip,
			SignerPosition = signerEmployee.StructuralPosition,
			LicenseStatus = isGetNumber ? OssLicenseStatus.PengambilanNomor : OssLicenseStatus.Disetujui,
			LicenseFileUrl = null,
			Description = null,
            AttachmentFileUrl = isGetNumber ? "-" : fileUrl,
            LicenseNumberNomenclature = "-",
            LicenseMonthDuration = totalMonthsDuration,
            LicenseYearDuration = model.PermitDate.Value.Year - model.PermitExpiredDate.Value.Year,
			LicenseType = null,
            PnbpData = []
		};

		var request = new SendLicenseRequestDto { Data = data };
        SendLicenseResponseDto result;

        try
        {
            result = await ossService.SendLicenseAsync(request);
            if (result == null)
                throw new InternalServerErrorException("[OSS][Send License]: Error in send license with oss license id: " + model.OssLicenseId);
        }
        catch (Exception)
        {
            if (environment == "Production")
                throw;

            result = new SendLicenseResponseDto
            {
                Data = new SendLicenseResponseDataDto
                {
                    LicenseNumber = Guid.NewGuid().ToString("N")
                }
            };
        }

        return result;
	}

	public async Task<SendLicenseStatusResponseDto> SendLicenseStatusAsync(TModel model, string nib, string nip, string name, string ossLicenseStatus)
	{
        var data = new SendLicenseStatusRequestDataDto
        {
            Nib = nib,
            OssId = model.OssId,
            ProductId = "-",
            ProjectId = model.OssProjectId,
            LicenseId = model.OssLicenseId,
            LicenseCode = model.OssLicenseCode,
            InstanceCode = "022",
            StatusCode = ossLicenseStatus,
            StatusDate = DateTime.UtcNow.ToString("yyyy-MM-dd HH:mm:ss"),
            StatusNip = string.IsNullOrWhiteSpace(nip) ? "999999999" : nip,
            StatusName = string.IsNullOrWhiteSpace(name) ? "999999999" : name,
            Description = string.Empty,
            PnbpData = new PnbpDataDto()
        };

		var request = new SendLicenseStatusRequestDto { Data = data };
		return await ossService.SendLicenseStatusAsync(request);
	}

    public async Task<KemenhubOssResponseDto<InquiryNibCompactResponseDto>> InquiryNibAsync(string nib)
    {
        return await ossService.InquiryNibAsync(nib);
    }

    public async Task<KemenhubOssResponseDto<InquiryNibLegalResponseDto>> InquiryNibLegalAsync(string nib)
    {
        return await ossService.InquiryNibLegalAsync(nib);
    }

	public async Task<ReceiveNibResponseDto> ReceiveNibAsync(ReceiveNibRequestDto model)
	{
		return await ossService.ReceiveNibAsync(model);
	}
}
