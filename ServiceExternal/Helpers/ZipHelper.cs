using System.IO.Compression;
using System.IO;
using System.Text;
using System;

namespace ServiceExternal.Helpers
{
	public static class ZipHelper
	{
		public static string CompressToBase64(string data)
		{
			return Convert.ToBase64String(Compress(Encoding.UTF8.GetBytes(data)));
		}

		public static string DecompressFromBase64(string data)
		{
			return Encoding.UTF8.GetString(Decompress(Convert.FromBase64String(data)));
		}

		public static string CompressToString(string data)
		{
			return Encoding.UTF8.GetString(Compress(Encoding.UTF8.GetBytes(data)));
		}

		public static string DecompressFromString(string data)
		{
			return Encoding.UTF8.GetString(Decompress(Encoding.UTF8.GetBytes(data)));
		}

		public static byte[] Compress(byte[] data)
		{
			using (var sourceStream = new MemoryStream(data))
			using (var destinationStream = new MemoryStream())
			{
				CompressTo(sourceStream, destinationStream);
				return destinationStream.ToArray();
			}
		}

		public static byte[] Decompress(byte[] data)
		{
			using (var sourceStream = new MemoryStream(data))
			using (var destinationStream = new MemoryStream())
			{
				DecompressTo(sourceStream, destinationStream);
				return destinationStream.ToArray();
			}
		}

		public static void CompressTo(Stream stream, Stream outputStream)
		{
			using (var gZipStream = new GZipStream(outputStream, CompressionMode.Compress))
			{
				stream.CopyTo(gZipStream);
				gZipStream.Flush();
			}
		}

		public static void DecompressTo(Stream stream, Stream outputStream)
		{
			using (var gZipStream = new GZipStream(stream, CompressionMode.Decompress))
			{
				gZipStream.CopyTo(outputStream);
			}
		}
	}
}
