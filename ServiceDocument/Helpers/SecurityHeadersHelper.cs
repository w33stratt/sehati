using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;

namespace ServiceDocument.Helpers
{
    public static class SecurityHeadersHelper
    {
        public static HeaderPolicyCollection Configure(IApplicationBuilder app, IWebHostEnvironment env)
        {
            var policy = new HeaderPolicyCollection()
                .AddFrameOptionsSameOrigin()
                .AddXssProtectionBlock()
                .AddContentTypeOptionsNoSniff()
                .RemoveServerHeader()
                .AddPermissionsPolicy(builder =>
                {
                    builder.AddAccelerometer().None();
                    builder.AddAmbientLightSensor().None();
                    builder.AddAutoplay().None();
                    builder.AddCamera().None();
                    builder.AddEncryptedMedia().None();
                    builder.AddFullscreen().All();
                    builder.AddGeolocation().None();
                    builder.AddGyroscope().None();
                    builder.AddMagnetometer().None();
                    builder.AddMicrophone().None();
                    builder.AddMidi().None();
                    builder.AddPayment().None();
                    builder.AddPictureInPicture().None();
                    builder.AddSyncXHR().None();
                    builder.AddUsb().None();
                });

            AddCspHeaders(policy, env);

            return policy;
        }

        private static void AddCspHeaders(HeaderPolicyCollection policy, IWebHostEnvironment env)
        {
            policy.AddContentSecurityPolicy(builder =>
            {
                builder.AddObjectSrc().Self();
                builder.AddImgSrc().Self().From("data:");
                builder.AddFormAction().Self();
                builder.AddFontSrc().Self();
                builder.AddStyleSrc().Self();
                builder.AddScriptSrc().Self();
                builder.AddFrameSrc().Self();
                builder.AddFrameAncestors().Self();
            });

            policy.AddStrictTransportSecurityMaxAgeIncludeSubDomains(maxAgeInSeconds: 60 * 60 * 24 * 365);
        }
    }
}