using Model;
using Model.Oss;
using Model.Oss.Dto;
using Newtonsoft.Json;
using ServiceSehati.Storage;
using System;
using System.IO;
using System.Text;
using System.Threading.Tasks;

namespace ServiceSehati.Helpers
{
    public static class MockDataHelper
	{
		public static async Task<ReceiveNibRequestDto> MockOssRequestAsync(LayananCode code, bool isDone = false)
		{
			var storageService = new FileStorageService();
			using (var fs = await storageService.ReadAsync("Dummy/receiveNib.json"))
			using (var sr = new StreamReader(fs, Encoding.UTF8))
			{
				var json = await sr.ReadToEndAsync();
				var receiveNibData = JsonConvert.DeserializeObject<ReceiveNibRequestDto>(json);

				var project = await MockOssProjectAsync();
				var checklist = await MockOssChecklistAsync(code, project, false);

				receiveNibData.Data.Projects = [project];
				receiveNibData.Data.Checklists = [checklist];
				
				return receiveNibData;
			}
		}

		public static async Task<OssProjectDto> MockOssProjectAsync()
		{
			var storageService = new FileStorageService();
			using (var fs = await storageService.ReadAsync("Dummy/ossProject.json"))
			using (var sr = new StreamReader(fs, Encoding.UTF8))
			{
				var json = await sr.ReadToEndAsync();
				var project = JsonConvert.DeserializeObject<OssProjectDto>(json);

				var numberStr = new Random().Next(0, 999999).ToString("D13");
				project.Id = string.Format("R-{0}{1}", DateTime.UtcNow.ToString("yyyyMMdd"), numberStr);
				project.Number = project.Id;
				return project;
			}
		}

		public static async Task<OssChecklistDto> MockOssChecklistAsync(LayananCode code, OssProjectDto project, bool isDone = false)
		{
			var storageService = new FileStorageService();
			using (var fs = await storageService.ReadAsync("Dummy/ossChecklist.json"))
			using (var sr = new StreamReader(fs, Encoding.UTF8))
			{
				var json = await sr.ReadToEndAsync();
				var checklist = JsonConvert.DeserializeObject<OssChecklistDto>(json);

				var numberStr = new Random().Next(0, 999999).ToString("D13");
				checklist.LicenseId = string.Format("I-{0}{1}", DateTime.UtcNow.AddMonths(5).ToString("yyyyMMdd"), numberStr);
				checklist.ProjectId = project.Id;
				checklist.LicenseCode = code.OssCode;
				checklist.LicenseDate = null;
                checklist.LicenseNumber = null;
				checklist.LicenseStatus = OssLicenseStatus.DokumenBelumLengkap;

				if (isDone)
				{
					checklist.LicenseNumber = numberStr;
					checklist.LicenseDate = DateTime.UtcNow;
					checklist.LicenseStatus = OssLicenseStatus.Disetujui;
				}

				return checklist;
			}
		}
	}
}
