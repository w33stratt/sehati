using jsreport.Types;
using System.IO;
using System.Threading.Tasks;

namespace ServiceDocument.Services
{
    public interface IReportService
    {
        Task<Stream> Render(string templateName, object collection, int type);
    }
}
