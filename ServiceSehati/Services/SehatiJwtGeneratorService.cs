using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;
using ServiceSehati.Security;
using System;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;

namespace ServiceSehati.Services
{
    public class SehatiJwtGeneratorService
    {
        private readonly RsaSecurityKey rsaSecurityKey;
        private readonly TokenAuthOption tokenAuthOption;

        public SehatiJwtGeneratorService(IOptions<TokenAuthOption> tokenAuthOptions)
        {
            tokenAuthOption = tokenAuthOptions.Value;

            var privateKeyBase64Pem = tokenAuthOption.PrivateKey;
            var privateKeyPem = Encoding.UTF8.GetString(Convert.FromBase64String(privateKeyBase64Pem));

            var rsa = RSA.Create(); // NOT DISPOSED BECAUSE OF SINGLETON
            rsa.ImportFromPem(privateKeyPem.ToCharArray());
            rsaSecurityKey = new RsaSecurityKey(rsa);
            tokenAuthOption.SigningCredentials = new SigningCredentials(rsaSecurityKey, SecurityAlgorithms.RsaSha256)
            {
                CryptoProviderFactory = new CryptoProviderFactory { CacheSignatureProviders = false }
            };
        }

        public string GenerateToken(DateTime expires, ClaimsIdentity claims)
        {
            var handler = new JwtSecurityTokenHandler();
            var securityToken = handler.CreateToken(new SecurityTokenDescriptor
            {
                Issuer = tokenAuthOption.Issuer,
                Audience = tokenAuthOption.Audience,
                SigningCredentials = tokenAuthOption.SigningCredentials,
                Subject = claims,
                NotBefore = DateTime.UtcNow,
                Expires = expires
            });

            return handler.WriteToken(securityToken);
        }       
    }
}
