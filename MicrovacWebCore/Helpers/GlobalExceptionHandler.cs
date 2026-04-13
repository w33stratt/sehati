using FluentValidation;
using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using MicrovacWebCore.Exceptions;
using MicrovacWebCore.Responses;
using Newtonsoft.Json;
using Newtonsoft.Json.Serialization;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;

namespace MicrovacWebCore.Helpers
{
    public class GlobalExceptionHandler : IExceptionHandler
    {
        protected readonly IHostEnvironment env;
        protected readonly ILogger<GlobalExceptionHandler> logger;
        protected readonly JsonSerializerSettings jsonSerializerSettings;
        protected readonly Dictionary<Type, Action<Exception, ProblemDetails>> exceptionHandlers;

        public GlobalExceptionHandler(
            IHostEnvironment env,
            ILogger<GlobalExceptionHandler> logger
        )
        {
            this.env = env;
            this.logger = logger;

            jsonSerializerSettings = new JsonSerializerSettings
            {
                ContractResolver = new CamelCasePropertyNamesContractResolver(),
                ReferenceLoopHandling = ReferenceLoopHandling.Ignore
            };

            exceptionHandlers = GetDefaultExceptionHandlers();
        }

        public async ValueTask<bool> TryHandleAsync(HttpContext httpContext, Exception exception, CancellationToken cancellationToken)
        {
            var problemDetails = GetProblemDetails(exception);
            if (env.IsDevelopment())
                problemDetails.Extensions.Add("stackTrace", exception.StackTrace);

            httpContext.Response.ContentType = "application/problem+json; charset=UTF-8";
            httpContext.Response.StatusCode = problemDetails.Status.Value;

            await httpContext.Response.WriteAsync(JsonConvert.SerializeObject(problemDetails, jsonSerializerSettings), cancellationToken);
            return true;
        }

        protected virtual ProblemDetails GetProblemDetails(Exception exception)
        {
            var problemDetails = new ProblemDetails();

            var exceptionType = exception.GetType();
            var isGeneric = exceptionType.IsGenericType;
            if (isGeneric)
                exceptionType = exceptionType.GetGenericTypeDefinition();

            if (exceptionHandlers.TryGetValue(exceptionType, out var handler))
            {
                handler(exception, problemDetails);
            }
            else
            {
                HandleUnknownException(exception, problemDetails);
            }

            return problemDetails;
        }

        protected static void HandleBadRequestException(BadRequestException exception, ProblemDetails problemDetails)
        {
            ProblemDetailsDefaults.Apply(problemDetails, StatusCodes.Status400BadRequest);
            problemDetails.Detail = exception.Message;
        }

        protected static void HandleUnauthorizedException(UnauthorizedException exception, ProblemDetails problemDetails)
        {
            ProblemDetailsDefaults.Apply(problemDetails, StatusCodes.Status401Unauthorized);
            problemDetails.Detail = exception.Message;
        }

        protected static void HandleForbiddenException(ForbiddenException exception, ProblemDetails problemDetails)
        {
            ProblemDetailsDefaults.Apply(problemDetails, StatusCodes.Status403Forbidden);
            problemDetails.Detail = exception.Message;
        }

        protected static void HandleNotFoundException(NotFoundException exception, ProblemDetails problemDetails)
        {
            ProblemDetailsDefaults.Apply(problemDetails, StatusCodes.Status404NotFound);
            problemDetails.Detail = exception.Message;
        }

        protected static void HandleValidationException(ValidationException exception, ProblemDetails problemDetails)
        {
            ProblemDetailsDefaults.Apply(problemDetails, StatusCodes.Status400BadRequest);
            problemDetails.Detail = exception.Errors.First().ErrorMessage;
            problemDetails.Extensions.Add("errors", exception.Errors.ToDictionary(x => x.PropertyName, x => x.ErrorMessage));
        }

        protected static void HandleInternalServerErrorException(InternalServerErrorException exception, ProblemDetails problemDetails)
        {
            ProblemDetailsDefaults.Apply(problemDetails, StatusCodes.Status500InternalServerError);
            problemDetails.Detail = exception.Message;
        }

        protected static void HandleUnknownException(Exception exception, ProblemDetails problemDetails)
        {
            ProblemDetailsDefaults.Apply(problemDetails, StatusCodes.Status500InternalServerError);
            problemDetails.Detail = "An error occurred while processing your request.";
        }

        private static Dictionary<Type, Action<Exception, ProblemDetails>> GetDefaultExceptionHandlers()
        {
            return new Dictionary<Type, Action<Exception, ProblemDetails>>
            {
                { typeof(BadRequestException), (ex, pd) => HandleBadRequestException((BadRequestException)ex, pd) },
                { typeof(UnauthorizedException), (ex, pd) => HandleUnauthorizedException((UnauthorizedException)ex, pd) },
                { typeof(ForbiddenException), (ex, pd) => HandleForbiddenException((ForbiddenException)ex, pd) },
                { typeof(NotFoundException), (ex, pd) => HandleNotFoundException((NotFoundException)ex, pd) },
                { typeof(InternalServerErrorException), (ex, pd) => HandleInternalServerErrorException((InternalServerErrorException)ex, pd) },
                { typeof(ValidationException), (ex, pd) => HandleValidationException((ValidationException)ex, pd) }
            };
        }
    }
}
