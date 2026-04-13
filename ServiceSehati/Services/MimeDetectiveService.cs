using MimeDetective;
using System.IO;
using System.Linq;

namespace ServiceSehati.Services;

public class MimeDetectiveService
{
    private readonly ContentInspector inspector;

    public MimeDetectiveService()
    {
        inspector = new ContentInspectorBuilder()
        {
            Definitions = MimeDetective.Definitions.Default.All()
        }.Build();
    }

    public string GetMimeType(Stream stream)
    {
        var result = inspector.Inspect(stream);
        if (result.Length == 0)
            return null;

        return result.FirstOrDefault().Definition.File.MimeType;
    }

    public bool IsPdf(Stream stream)
    {
        var result = inspector.Inspect(stream);
        if (result.Length == 0)
            return false;

        return result.FirstOrDefault().Definition.File.MimeType == "application/pdf";
    }

    public bool IsImage(Stream stream)
    {
        var result = inspector.Inspect(stream);
        if (result.Length == 0)
            return false;

        return result.FirstOrDefault().Definition.File.MimeType.StartsWith("image/");
    }
}
