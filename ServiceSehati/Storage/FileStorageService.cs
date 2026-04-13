using GatewayProtocol;
using System;
using System.IO;
using System.Threading.Tasks;

namespace ServiceSehati.Storage
{
    public class FileStorageService : IStorageService
    {
        public Task<Stream> ReadAsync(string path)
        {
            return Task.FromResult((Stream)new FileStream(path, FileMode.Open, FileAccess.Read));
        }

        public Task<Stream> ReadAsync(string path, string range)
        {
            return ReadAsync(path);
        }

        public Task<Stream> ReadAsync(string path, int bufferSize)
        {
            return Task.FromResult((Stream)new FileStream(path, FileMode.Open, FileAccess.Read, FileShare.Read, bufferSize));
        }

        public async Task<Stream> WriteAsync(string path, byte[] content)
        {
            var fileStream = new FileStream(path, FileMode.OpenOrCreate, FileAccess.Write);
            await fileStream.WriteAsync(content.AsMemory(0, content.Length));
            return fileStream;
        }

        public async Task<Stream> WriteAsync(string path, Stream content)
        {
            var fileStream = new FileStream(path, FileMode.OpenOrCreate, FileAccess.ReadWrite);
            await content.CopyToAsync(fileStream);
            return fileStream;
        }

        public async Task<Stream> WriteAsync(string path, Stream content, int bufferSize)
        {
            var fileStream = new FileStream(path, FileMode.OpenOrCreate, FileAccess.ReadWrite, FileShare.ReadWrite, bufferSize);
            await content.CopyToAsync(fileStream);
            return fileStream;
        }

        public async Task MoveAsync(string sourcePath, string destinationPath)
        {
            var directoryPath = Path.GetDirectoryName(destinationPath);
            await CreateDirectoryAsync(directoryPath);
            File.Move(sourcePath, destinationPath, true);
        }

      
        public Task DeleteAsync(string path)
        {
            File.Delete(path);
            return Task.CompletedTask;
        }

        public Task CreateDirectoryAsync(string path)
        {
            if (!Directory.Exists(path))
                Directory.CreateDirectory(path);
            return Task.CompletedTask;
        }

        public async Task CopyDirectoryAsync(string sourcePath, string destinationPath)
        {
            var sourceDirectoryInfo = new DirectoryInfo(sourcePath);
            var destinationDirectoryInfo = new DirectoryInfo(destinationPath);
            await Task.Run(() => CopyFilesAsync(sourceDirectoryInfo, destinationDirectoryInfo));
        }

        public Task MoveDirectoryAsync(string sourcePath, string destinationPath)
        {
            Directory.Move(sourcePath, destinationPath);
            return Task.CompletedTask;
        }


        public Task<DateTime> GetLastModified(string path)
        {
            return Task.FromResult(File.GetLastWriteTime(path));
        }

        private async Task CopyFilesAsync(DirectoryInfo source, DirectoryInfo destination)
        {
            await CreateDirectoryAsync(destination.FullName);

            foreach (var file in source.GetFiles())
            {
                var destinationFile = Path.Combine(destination.FullName, file.Name);
                file.CopyTo(destinationFile, true);
            }

            foreach (var sourceSubDirectory in source.GetDirectories())
            {
                var destinationSubDirectory = destination.CreateSubdirectory(sourceSubDirectory.Name);
                await CopyFilesAsync(sourceSubDirectory, destinationSubDirectory);                
            }
        }
    }
}
