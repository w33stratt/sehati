using Microsoft.AspNetCore.Mvc;
using MicrovacWebCore.Helpers;
using Model;
using Model.Simponi;
using System.Threading.Tasks;

namespace ServiceJob.Services
{
	public interface ISehatiService
    {
        Task LoginServiceAsync();
		Task<RequestResult> RenewBillingAsync(UpdateBillingStatusDto model);
		Task<RequestResult> UpdateBillingStatusAsync(UpdateBillingStatusDto model);
	}
}
