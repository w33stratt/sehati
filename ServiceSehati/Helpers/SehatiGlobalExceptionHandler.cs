using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using MicrovacWebCore.Helpers;
using MicrovacWebCore.Responses;
using ServiceSehati.Exceptions;
using System;

namespace ServiceSehati.Helpers;

public class SehatiGlobalExceptionHandler : GlobalExceptionHandler
{
    public SehatiGlobalExceptionHandler(
        IHostEnvironment env,
        ILogger<SehatiGlobalExceptionHandler> logger
    ) : base(env, logger)
    {
        exceptionHandlers.Add(typeof(EsignException<>), (ex, pd) => HandleEsignException(ex, pd));

    }

    private static void HandleEsignException(Exception ex, ProblemDetails problemDetails)
    {
        ProblemDetailsDefaults.Apply(problemDetails, StatusCodes.Status400BadRequest);
        var exceptionType = ex.GetType();
        if (exceptionType.IsGenericType && exceptionType.GetGenericTypeDefinition() == typeof(EsignException<>))
        {
            dynamic dynamicException = Convert.ChangeType(ex, exceptionType);
            ProblemDetailsDefaults.Apply(problemDetails, StatusCodes.Status400BadRequest);
            problemDetails.Detail = "Dokumen gagal ditandatangani secara elektronik - " + dynamicException.EsignLog.Message;
        }
        else
        {
            // Fallback handling if the exception is not of the expected generic type
            ProblemDetailsDefaults.Apply(problemDetails, StatusCodes.Status500InternalServerError);
            problemDetails.Detail = "An error occurred while processing your request.";
        }
    }

}
