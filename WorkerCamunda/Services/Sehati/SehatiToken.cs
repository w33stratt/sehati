using System.IdentityModel.Tokens.Jwt;
using System;

namespace WorkerCamunda.Services.Sehati
{
    public sealed class SehatiToken
    {
        private static readonly SehatiToken instance = new();
        static SehatiToken() { }
        private SehatiToken() { }
        public static SehatiToken Instance { get { return instance; } }
        public string Token { get; set; }
        public bool IsExpired()
        {
            if (string.IsNullOrWhiteSpace(Token))
                return true;

            var handler = new JwtSecurityTokenHandler();
            var jsonToken = handler.ReadToken(Token);
            var token = jsonToken as JwtSecurityToken;
            return DateTime.UtcNow > token.ValidTo;
        }
    }
}
