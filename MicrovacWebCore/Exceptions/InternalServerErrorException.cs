using System;

namespace MicrovacWebCore.Exceptions
{
    public class InternalServerErrorException : Exception
    {
        public object Errors { get; set; }

        public InternalServerErrorException() : base("There is something wrong with the request.")
        {
        }

        public InternalServerErrorException(string message) : base(message)
        {
        }

        public InternalServerErrorException(string message, Exception innerException) : base(message, innerException)
        {
        }
    }
}