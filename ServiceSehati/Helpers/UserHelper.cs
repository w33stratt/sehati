using System;
using System.Linq;
using Model;

namespace ServiceSehati.Helpers
{
	public static class UserHelper
	{
		public static bool IsUserNameValid(string userName, UserNameType type)
		{
			return type switch
			{
				UserNameType.NIB => IsNibValid(userName),
				UserNameType.NIP => IsNipValid(userName),
				UserNameType.NIK => IsNikValid(userName),
				_ => false,
			};
		}

		public static bool IsUserNameValid(string userName)
		{
			return IsNibValid(userName) || IsNipValid(userName) || IsNikValid(userName);
		}

		public static bool IsNibValid(string nib)
		{
			return nib.Length == 13 && nib.All(char.IsDigit);
		}

		public static bool IsNipValid(string nip)
		{
			return nip.Length == 18 && nip.All(char.IsDigit);
		}

		public static bool IsNikValid(string nik)
		{
			return nik.Length == 16 && nik.All(char.IsDigit);
		}

		public static UserNameType GetUserNameType(string userName)
		{
			if (IsNipValid(userName))
				return UserNameType.NIP;
			if (IsNikValid(userName))
				return UserNameType.NIK;
			if (IsNibValid(userName))
				return UserNameType.NIB;

			throw new NotImplementedException("Wrong user name type.");
		}
	}
}
