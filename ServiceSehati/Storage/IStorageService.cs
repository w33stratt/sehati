using System;
using System.IO;
using System.Threading.Tasks;

namespace ServiceSehati.Storage
{
    public interface IStorageService
    {
        Task<Stream> ReadAsync(string path);

        Task<Stream> ReadAsync(string path, string range);

        Task<Stream> ReadAsync(string path, int bufferSize);

        Task<Stream> WriteAsync(string path, byte[] content);

        Task<Stream> WriteAsync(string path, Stream content);

        Task<Stream> WriteAsync(string path, Stream content, int bufferSize);

        Task MoveAsync(string sourcePath, string destinationPath);

        Task DeleteAsync(string path);

        Task CreateDirectoryAsync(string path);

        Task CopyDirectoryAsync(string sourcePath, string destinationPath);

        Task MoveDirectoryAsync(string sourcePath, string destinationPath);

        Task<DateTime> GetLastModified(string path);
    }
}
