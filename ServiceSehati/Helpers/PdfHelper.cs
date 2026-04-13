using PdfSharp.Pdf.IO;
using PdfSharp.Pdf;
using System.Collections.Generic;
using System.IO;
using System.Linq;

namespace ServiceSehati.Helpers
{
    public static class PdfHelper
    {
        public static Stream MergePdf(List<Stream> inputStreams)
        {
            if (inputStreams.Count == 1)
                return inputStreams.First();

            using (PdfDocument outputDocument = new PdfDocument())
            {
                foreach (var inputStream in inputStreams)
                {
                    using (PdfDocument inputDocument = PdfReader.Open(inputStream, PdfDocumentOpenMode.Import))
                    {
                        for (int i = 0; i < inputDocument.PageCount; i++)
                        {
                            PdfPage page = inputDocument.Pages[i];
                            outputDocument.AddPage(page);
                        }
                    }
                }

                var memoryStream = new MemoryStream();
                outputDocument.Save(memoryStream);
                return memoryStream;
            }
        }
    }
}
