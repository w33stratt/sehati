using System;
using System.IO;
using System.Security.Cryptography;

namespace ServiceSehati.Helpers
{
    public static class EncryptionHelper
    {
        public static string Encrypt(string plainText, string password, int saltSize = 0, int iterations = 20)
        {
            using (var passwordBytes = new Rfc2898DeriveBytes(password, saltSize, iterations, HashAlgorithmName.SHA256))
            {
                using (var aes = Aes.Create())
                {
                    aes.Key = passwordBytes.GetBytes(32);
                    aes.IV = passwordBytes.GetBytes(16);
                    aes.Padding = PaddingMode.PKCS7;

                    using (MemoryStream ms = new MemoryStream())
                    {
                        using (CryptoStream cs = new CryptoStream(ms, aes.CreateEncryptor(), CryptoStreamMode.Write))
                        {
                            using (StreamWriter streamWriter = new StreamWriter(cs))
                            {
                                streamWriter.Write(plainText);
                            }
                        }
                        return Convert.ToBase64String(ms.ToArray());
                    }
                }
            }
        }

        public static string Decrypt(string encrypted, string password, int saltSize = 0, int iterations = 20)
        {
            byte[] encryptedBytes = Convert.FromBase64String(encrypted);

            using (var passwordBytes = new Rfc2898DeriveBytes(password, saltSize, iterations, HashAlgorithmName.SHA256))
            {
                using (var aes = Aes.Create())
                {
                    aes.Key = passwordBytes.GetBytes(32);
                    aes.IV = passwordBytes.GetBytes(16);
                    aes.Padding = PaddingMode.PKCS7;

                    using (MemoryStream ms = new MemoryStream(encryptedBytes))
                    {
                        using (CryptoStream cs = new CryptoStream(ms, aes.CreateDecryptor(), CryptoStreamMode.Read))
                        {
                            using (StreamReader streamReader = new StreamReader(cs))
                            {
                                return streamReader.ReadToEnd();
                            }
                        }
                    }
                }
            }
        }

        public static string CreateHash(string password, int saltSize = 16, int iterations = 20, int hashSize = 24)
        {
            using (var rng = RandomNumberGenerator.Create())
            {
                byte[] salt = new byte[saltSize];
                rng.GetBytes(salt);

                using (var passwordBytes = new Rfc2898DeriveBytes(password, salt, iterations, HashAlgorithmName.SHA256))
                {
                    byte[] hash = passwordBytes.GetBytes(hashSize);
                    return Convert.ToBase64String(hash) + ":" + Convert.ToBase64String(salt) + ":" + iterations;
                }
            }
        }

        public static bool ValidatePassword(string password, string correctHash)
        {
            var splitted = correctHash.Split(':');
            var iterations = int.Parse(splitted[2]);
            byte[] salt = Convert.FromBase64String(splitted[1]);
            byte[] hash = Convert.FromBase64String(splitted[0]);

            using (var passwordBytes = new Rfc2898DeriveBytes(password, salt, iterations, HashAlgorithmName.SHA256))
            {
                byte[] testHash = passwordBytes.GetBytes(hash.Length);
                return SlowEquals(hash, testHash);
            }
        }

        private static bool SlowEquals(byte[] a, byte[] b)
        {
            uint diff = (uint)a.Length ^ (uint)b.Length;
            for (int i = 0; i < a.Length && i < b.Length; i++)
                diff |= (uint)(a[i] ^ b[i]);
            return diff == 0;
        }
    }
}
