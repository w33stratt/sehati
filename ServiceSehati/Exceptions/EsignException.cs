using System;

namespace ServiceSehati.Exceptions
{
    public class EsignException<T> : Exception
    {
        public T EsignLog { get; set; }

        public EsignException() : base("There is something wrong with the request.")
        {
        }

        public EsignException(T esignLog)
        {
            EsignLog = esignLog;
        }

        public EsignException(string message) : base(message)
        {
        }

        public EsignException(string message, Exception innerException) : base(message, innerException)
        {
        }
    }
}
