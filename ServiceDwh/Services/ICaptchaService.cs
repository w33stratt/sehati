using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using Newtonsoft.Json;
using System.Net.Http;
using System.Text.Json.Serialization;
using System.Threading.Tasks;

namespace ServiceDwh.Services
{
    public interface ICaptchaService
    {
        Task<bool> IsValid(string token);
    }
}
