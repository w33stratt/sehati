using Microsoft.AspNetCore.Http;
using System;
using System.IO;
using System.IO.Compression;
using System.Threading.Tasks;

namespace ServiceSehati.Helpers
{
    public static class IOHelper
    {
        public static void CreateDirectory(string directoryPath)
        {
            if (!Directory.Exists(directoryPath))
                Directory.CreateDirectory(directoryPath);
        }

        public static void DeleteDirectory(string directoryPath)
        {
            if (Directory.Exists(directoryPath))
                Directory.Delete(directoryPath, true);
        }

        public static void StreamCopy(string filePath, IFormFile file)
        {
            using var stream = new FileStream(filePath, FileMode.Create);
            file.CopyTo(stream);
        }

        public static async Task StreamCopyAsync(string filePath, IFormFile file)
        {
            using var stream = new FileStream(filePath, FileMode.Create);
            await file.CopyToAsync(stream);
        }

        public static string ExtractTempZip(IFormFile file)
        {
            var tempDirectoryName = Guid.NewGuid().ToString("N");
            var tempDirectoryPath = Path.Combine(Path.GetTempPath(), tempDirectoryName);
            var zipPath = Path.Combine(tempDirectoryPath, file.FileName);

            StreamCopy(zipPath, file);
            ZipFile.ExtractToDirectory(zipPath, tempDirectoryPath);

            return tempDirectoryPath;
        }
    }

    public static class FormFileExtensions
    {
        public static async Task<byte[]> GetBytes(this IFormFile formFile)
        {
            using var memoryStream = new MemoryStream();
            await formFile.CopyToAsync(memoryStream);
            return memoryStream.ToArray();
        }
    }
}