using Microsoft.AspNetCore.Authorization;
using Microsoft.Extensions.DependencyInjection;
using MicrovacWebCore.Security;
using ServiceSehati.Security;
using ServiceSehati.Services.Base;
using ServiceSehati.Services.Factories;
using ServiceSehati.Services.Interfaces;
using ServiceSehati.Services.Layanan;

namespace ServiceSehati.Services
{
    public static class SehatiServiceExtension
    {
        public static void AddSehatiServices(this IServiceCollection services)
        {
            // REGISTER FACTORIES
            services.AddScoped<LayananServiceFactory>();
            services.AddScoped<LayananOssServiceFactory>();
            services.AddScoped<LayananEvaluatorServiceFactory>();
            services.AddScoped<LayananChecklistServiceFactory>();
            services.AddScoped<LayananPaymentServiceFactory>();            
            services.AddScoped<LayananGeneratorService>();

            services.AddScoped(typeof(BaseLayananService<,,,>));
            services.AddScoped(typeof(BaseLayananOssService<>));
            services.AddScoped(typeof(BaseLayananEvaluatorService<,,>));
            services.AddScoped(typeof(BaseLayananChecklistService<,>));
            services.AddScoped(typeof(BaseLayananPaymentService<,>));            

            services.AddScoped<ILayananNotificationService, BaseLayananNotificationService>();
            services.AddScoped<ILayananTaskService, BaseLayananTaskService>();
        }

        public static void AddSehatiSecurityHandlers(this IServiceCollection services)
        {
            services.AddSingleton<IAuthorizationHandler, HasClaimsAuthorizationHandler>();
            services.AddSingleton<IAuthorizationHandler, ExceptClaimsAuthorizationHandler>();

            services.AddSingleton<IAuthorizationHandler, ReadLayananChecklistHandler>();
            services.AddSingleton<IAuthorizationHandler, ManageUnavailableUserHandler>();
            services.AddSingleton<IAuthorizationHandler, ManageModelHasCompanyHandler>();
            services.AddSingleton<IAuthorizationHandler, ManageEsignDocumentHandler>();

            services.AddSingleton<IAuthorizationHandler, ManageBeritaAcaraPembangunanTersusHandler>();
            services.AddSingleton<IAuthorizationHandler, ManageBeritaAcaraPembangunanTersusInternalHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePembangunanTersusHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePembangunanTersusInternalHandler>();

            services.AddSingleton<IAuthorizationHandler, ManageBeritaAcaraPengoperasianTersusHandler>();
            services.AddSingleton<IAuthorizationHandler, ManageBeritaAcaraPengoperasianTersusInternalHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePengoperasianTersusHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePengoperasianTersusInternalHandler>();

            services.AddSingleton<IAuthorizationHandler, ManageBeritaAcaraPengembanganTersusHandler>();
            services.AddSingleton<IAuthorizationHandler, ManageBeritaAcaraPengembanganTersusInternalHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePengembanganTersusHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePengembanganTersusInternalHandler>();

            services.AddSingleton<IAuthorizationHandler, ManageBeritaAcaraPerpanjanganPengoperasianTersusHandler>();
            services.AddSingleton<IAuthorizationHandler, ManageBeritaAcaraPerpanjanganPengoperasianTersusInternalHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePerpanjanganPengoperasianTersusHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePerpanjanganPengoperasianTersusInternalHandler>();

            services.AddSingleton<IAuthorizationHandler, ManageBeritaAcaraPerpanjanganPembangunanTersusHandler>();
            services.AddSingleton<IAuthorizationHandler, ManageBeritaAcaraPerpanjanganPembangunanTersusInternalHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePerpanjanganPembangunanTersusHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePerpanjanganPembangunanTersusInternalHandler>();

            services.AddSingleton<IAuthorizationHandler, ManageBeritaAcaraPerpanjanganPengembanganTersusHandler>();
            services.AddSingleton<IAuthorizationHandler, ManageBeritaAcaraPerpanjanganPengembanganTersusInternalHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePerpanjanganPengembanganTersusHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePerpanjanganPengembanganTersusInternalHandler>();

            services.AddSingleton<IAuthorizationHandler, ManageBeritaAcaraPenyesuaianTersusHandler>();
            services.AddSingleton<IAuthorizationHandler, ManageBeritaAcaraPenyesuaianTersusInternalHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePenyesuaianTersusHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePenyesuaianTersusInternalHandler>();

            // WHY SCOPED? THERE IS A DBCONTEXT DEPENDENCY
            services.AddScoped<IAuthorizationHandler, ManageTersusTemporaryHandler>();
            services.AddScoped<IAuthorizationHandler, ManageTersusTemporaryInternalHandler>();

            #region TUKS
            services.AddSingleton<IAuthorizationHandler, ManageBeritaAcaraPembangunanTuksHandler>();
            services.AddSingleton<IAuthorizationHandler, ManageBeritaAcaraPembangunanTuksInternalHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePembangunanTuksHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePembangunanTuksInternalHandler>();

            services.AddSingleton<IAuthorizationHandler, ManageBeritaAcaraPengoperasianTuksHandler>();
            services.AddSingleton<IAuthorizationHandler, ManageBeritaAcaraPengoperasianTuksInternalHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePengoperasianTuksHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePengoperasianTuksInternalHandler>();

            services.AddSingleton<IAuthorizationHandler, ManageBeritaAcaraPengembanganTuksHandler>();
            services.AddSingleton<IAuthorizationHandler, ManageBeritaAcaraPengembanganTuksInternalHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePengembanganTuksHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePengembanganTuksInternalHandler>();

            services.AddSingleton<IAuthorizationHandler, ManageBeritaAcaraPerpanjanganPengoperasianTuksHandler>();
            services.AddSingleton<IAuthorizationHandler, ManageBeritaAcaraPerpanjanganPengoperasianTuksInternalHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePerpanjanganPengoperasianTuksHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePerpanjanganPengoperasianTuksInternalHandler>();

            services.AddSingleton<IAuthorizationHandler, ManageBeritaAcaraPerpanjanganPembangunanTuksHandler>();
            services.AddSingleton<IAuthorizationHandler, ManageBeritaAcaraPerpanjanganPembangunanTuksInternalHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePerpanjanganPembangunanTuksHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePerpanjanganPembangunanTuksInternalHandler>();

            services.AddSingleton<IAuthorizationHandler, ManageBeritaAcaraPerpanjanganPengembanganTuksHandler>();
            services.AddSingleton<IAuthorizationHandler, ManageBeritaAcaraPerpanjanganPengembanganTuksInternalHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePerpanjanganPengembanganTuksHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePerpanjanganPengembanganTuksInternalHandler>();

            services.AddSingleton<IAuthorizationHandler, ManageBeritaAcaraPenyesuaianTuksHandler>();
            services.AddSingleton<IAuthorizationHandler, ManageBeritaAcaraPenyesuaianTuksInternalHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePenyesuaianTuksHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePenyesuaianTuksInternalHandler>();

            // WHY SCOPED? THERE IS A DBCONTEXT DEPENDENCY
            services.AddScoped<IAuthorizationHandler, ManageTuksTemporaryHandler>();
            services.AddScoped<IAuthorizationHandler, ManageTuksTemporaryInternalHandler>();
            #endregion

            services.AddSingleton<IAuthorizationHandler, ManageSiukakHandler>();
            services.AddSingleton<IAuthorizationHandler, ManageSiukakInternalHandler>();

            services.AddSingleton<IAuthorizationHandler, ManageKerjaKerukHandler>();
            services.AddSingleton<IAuthorizationHandler, ManageKerjaKerukInternalHandler>();

            services.AddSingleton<IAuthorizationHandler, ManagePerpanjanganKerjaKerukHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePerpanjanganKerjaKerukInternalHandler>();

            services.AddSingleton<IAuthorizationHandler, ManageKerjaReklamasiHandler>();
            services.AddSingleton<IAuthorizationHandler, ManageKerjaReklamasiInternalHandler>();

            services.AddSingleton<IAuthorizationHandler, ManagePerpanjanganKerjaReklamasiHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePerpanjanganKerjaReklamasiInternalHandler>();

            services.AddSingleton<IAuthorizationHandler, ManageKerjaKerukReklamasiHandler>();
            services.AddSingleton<IAuthorizationHandler, ManageKerjaKerukReklamasiInternalHandler>();

            services.AddSingleton<IAuthorizationHandler, ManagePemanfaatanGarisPantaiHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePemanfaatanGarisPantaiInternalHandler>();

            services.AddSingleton<IAuthorizationHandler, ManagePerpanjanganKerjaKerukReklamasiHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePerpanjanganKerjaKerukReklamasiInternalHandler>();

            services.AddSingleton<IAuthorizationHandler, ManagePembangunanInstalasiPerairanHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePembangunanInstalasiPerairanInternalHandler>();

            services.AddSingleton<IAuthorizationHandler, ManagePembongkaranInstalasiPerairanHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePembongkaranInstalasiPerairanInternalHandler>();

            services.AddSingleton<IAuthorizationHandler, ManageSuttHandler>();
            services.AddSingleton<IAuthorizationHandler, ManageSuttInternalHandler>();

            services.AddSingleton<IAuthorizationHandler, ManagePemanfaatanInstalasiPerairanHandler>();
            services.AddSingleton<IAuthorizationHandler, ManagePemanfaatanInstalasiPerairanInternalHandler>();

            services.AddSingleton<IAuthorizationHandler, ManageSalvageHandler>();
            services.AddSingleton<IAuthorizationHandler, ManageSalvageInternalHandler>();

            services.AddSingleton<IAuthorizationHandler, ManageRsoHandler>();
            services.AddSingleton<IAuthorizationHandler, ManageRsoInternalHandler>();

            services.AddSingleton<IAuthorizationHandler, ManageEblankoHandler>();
            services.AddSingleton<IAuthorizationHandler, ManageEblankoInternalHandler>();
        }

    }
}

