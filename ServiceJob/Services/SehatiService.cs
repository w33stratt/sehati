using Flurl;
using Microsoft.Extensions.Configuration;
using MicrovacWebCore.Helpers;
using Model;
using Model.Common.Dto;
using Model.Simponi;
using Newtonsoft.Json;
using System;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;
using System.Threading.Tasks;

namespace ServiceJob.Services
{
	public class SehatiService : ISehatiService
	{
		private readonly HttpClient httpClient;
		private readonly string host;
		private readonly string apiKey;
		private readonly string username;
		private readonly string password;

		public SehatiService(
			IConfiguration configuration,
			HttpClient httpClient
		)
		{
			host = configuration["ServiceSehati:Host"];
			apiKey = configuration["ServiceSehati:ApiKey"];
			username = configuration["ServiceSehati:Username"];
			password = configuration["ServiceSehati:Password"];

			this.httpClient = httpClient;
		}

		public async Task LoginServiceAsync()
		{
			var url = new Url(host).AppendPathSegments("api", "v1", "account", "login", "service");

			var content = new StringContent(
				JsonConvert.SerializeObject(new LoginDto
				{
					UserName = username,
					Password = password,
					RememberMe = true
				}),
				Encoding.UTF8,
				"application/json"
			);

			var request = new HttpRequestMessage(HttpMethod.Post, url.ToUri()) { Content = content };
			request.Headers.Add("X-API-KEY", apiKey);

			var response = await httpClient.SendAsync(request);
			response.EnsureSuccessStatusCode();
			var responseString = await response.Content.ReadAsStringAsync();

			var loginDto = JsonConvert.DeserializeObject<LoginResponseDto>(responseString);
			var sehatiToken = SehatiToken.Instance;
			sehatiToken.Token = loginDto.Data.AccessToken;
		}

		public async Task<SimponiBilling> GetBillingAsync(long billingId)
		{
			if (SehatiToken.Instance.IsExpired())
				await LoginServiceAsync();

			var accessToken = SehatiToken.Instance.Token;
			var url = new Url(host)
				.AppendPathSegments("api", "v1", "simponi-billing", billingId);

			var request = new HttpRequestMessage(HttpMethod.Get, url.ToUri());
			request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", accessToken);
			var response = await httpClient.SendAsync(request);
			response.EnsureSuccessStatusCode();
			var responseString = await response.Content.ReadAsStringAsync();

			var billing = JsonConvert.DeserializeObject<SimponiBilling>(responseString);
			return billing;
		}

		public async Task<RequestResult> UpdateBillingStatusAsync(UpdateBillingStatusDto model)
		{
			if (SehatiToken.Instance.IsExpired())
				await LoginServiceAsync();

			var accessToken = SehatiToken.Instance.Token;
			var url = GetBaseBillingUrl(model.Id, model.LayananType, model.LayananTariffType).AppendPathSegment("status");

			var content = new StringContent(
				JsonConvert.SerializeObject(model),
				Encoding.UTF8,
				"application/json"
			);

			var request = new HttpRequestMessage(HttpMethod.Post, url.ToUri()) { Content = content };
			request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", accessToken);
			var response = await httpClient.SendAsync(request);
			response.EnsureSuccessStatusCode();
			var responseString = await response.Content.ReadAsStringAsync();

			var result = JsonConvert.DeserializeObject<RequestResult>(responseString);
			return result;
		}

		public async Task<RequestResult> RenewBillingAsync(UpdateBillingStatusDto model)
		{
			if (SehatiToken.Instance.IsExpired())
				await LoginServiceAsync();

			var accessToken = SehatiToken.Instance.Token;
			var url = GetBaseBillingUrl(model.Id, model.LayananType, model.LayananTariffType).AppendPathSegment("renew");

			var request = new HttpRequestMessage(HttpMethod.Get, url.ToUri());
			request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", accessToken);
			var response = await httpClient.SendAsync(request);
			response.EnsureSuccessStatusCode();
			var responseString = await response.Content.ReadAsStringAsync();

			var result = JsonConvert.DeserializeObject<RequestResult>(responseString);
			return result;
		}

		// # billing (base URL)
		private Url GetBaseBillingUrl(long id, LayananType type, LayananTariffType? layananTariffType)
		{
			switch (type)
			{
				case LayananType.PembangunanTersus:
					return new Url(host).AppendPathSegments("api", "v1", "tersus", "pembangunan", id, "billing");
				case LayananType.PengembanganTersus:
					return new Url(host).AppendPathSegments("api", "v1", "tersus", "pengembangan", id, "billing");
				case LayananType.PerpanjanganPengoperasianTersus:
					return new Url(host).AppendPathSegments("api", "v1", "tersus", "perpanjangan", "pengoperasian", id, "billing");
				case LayananType.PerpanjanganPembangunanTersus:
					return new Url(host).AppendPathSegments("api", "v1", "tersus", "perpanjangan", "pembangunan", id, "billing");
				case LayananType.PerpanjanganPengembanganTersus:
					return new Url(host).AppendPathSegments("api", "v1", "tersus", "perpanjangan", "pengembangan", id, "billing");
				case LayananType.PenyesuaianTersus:
					return new Url(host).AppendPathSegments("api", "v1", "tersus", "penyesuaian", id, "billing");

				case LayananType.PembangunanTuks:
					return new Url(host).AppendPathSegments("api", "v1", "tuks", "pembangunan", id, "billing");
				case LayananType.PengembanganTuks:
					return new Url(host).AppendPathSegments("api", "v1", "tuks", "pengembangan", id, "billing");
				case LayananType.PerpanjanganPengoperasianTuks:
					return new Url(host).AppendPathSegments("api", "v1", "tuks", "perpanjangan", "pengoperasian", id, "billing");
				case LayananType.PerpanjanganPembangunanTuks:
					return new Url(host).AppendPathSegments("api", "v1", "tuks", "perpanjangan", "pembangunan", id, "billing");
				case LayananType.PerpanjanganPengembanganTuks:
					return new Url(host).AppendPathSegments("api", "v1", "tuks", "perpanjangan", "pengembangan", id, "billing");
				case LayananType.PenyesuaianTuks:
					return new Url(host).AppendPathSegments("api", "v1", "tuks", "penyesuaian", id, "billing");

				case LayananType.KerjaKeruk:
					return new Url(host).AppendPathSegments("api", "v1", "keruk", "kerja", id, "billing");
				case LayananType.PerpanjanganKerjaKeruk:
					return new Url(host).AppendPathSegments("api", "v1", "keruk", "perpanjangan", id, "billing");
				case LayananType.KerjaReklamasi:
					return new Url(host).AppendPathSegments("api", "v1", "reklamasi", "kerja", id, "billing");
				case LayananType.PerpanjanganKerjaReklamasi:
					return new Url(host).AppendPathSegments("api", "v1", "reklamasi", "perpanjangan", id, "billing");
				case LayananType.KerjaKerukReklamasi:
					return new Url(host).AppendPathSegments("api", "v1", "keruk-reklamasi", "kerja", id, "billing");
				case LayananType.PerpanjanganKerjaKerukReklamasi:
					return new Url(host).AppendPathSegments("api", "v1", "keruk-reklamasi", "perpanjangan", id, "billing");
				case LayananType.PembangunanInstalasiPerairan:
					return new Url(host).AppendPathSegments("api", "v1", "pba", "pembangunan-instalasi", id, "billing");
				case LayananType.PembongkaranInstalasiPerairan:
					return new Url(host).AppendPathSegments("api", "v1", "pba", "pembongkaran-instalasi", id, "billing");
				case LayananType.Sutt:
					return new Url(host).AppendPathSegments("api", "v1", "pba", "sutt", id, "billing");
				case LayananType.PemanfaatanInstalasiPerairan:
					return new Url(host).AppendPathSegments("api", "v1", "pba", "pemanfaatan-instalasi", id, "billing");
				case LayananType.Salvage:
					return new Url(host).AppendPathSegments("api", "v1", "pba", "salvage", id, "billing");
				case LayananType.Siukak:
					if (layananTariffType == LayananTariffType.Evaluation)
						return new Url(host).AppendPathSegments("api", "v1", "siukak", id, "billing", "evaluation");
					else if (layananTariffType == LayananTariffType.Permit)
						return new Url(host).AppendPathSegments("api", "v1", "siukak", id, "billing");
					else
						throw new NotImplementedException("No base url layanan tariff type for siukak");
				case LayananType.Rso:
					return new Url(host).AppendPathSegments("api", "v1", "rso", id, "billing");
				case LayananType.Eblanko:
					return new Url(host).AppendPathSegments("api", "v1", "eblanko", id, "billing");
				default:
					throw new NotImplementedException("Update billing status url not found.");
			}
		}
	}
}
