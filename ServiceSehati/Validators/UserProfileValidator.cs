using FluentValidation;
using Model.Common.Dto;

namespace ServiceSehati.Validators
{
    public class UserProfileValidator : AbstractValidator<UserProfileDto>
    {
        private readonly string EmptyOldPassword = "Kata sandi lama tidak boleh kosong.";
        private readonly string EmptyNewPassword = "Kata sandi baru tidak boleh kosong.";
        private readonly string EmptyPasswordRepeat = "Ulangi kata sandi baru tidak boleh kosong.";
        private readonly string NewPasswordNotEqual = "Kata sandi baru dan ulangi kata sandi baru harus sama.";
        private readonly string MinimumPasswordLength = "Kata sandi minimal 5 karakter";

        public UserProfileValidator()
        {
            RuleFor(e => e.OldPassword).NotEmpty().WithMessage(EmptyOldPassword);
            RuleFor(e => e.NewPassword).NotEmpty().WithMessage(EmptyNewPassword);
            RuleFor(e => e.NewPassword).MinimumLength(5).WithMessage(MinimumPasswordLength);
            RuleFor(e => e.NewPasswordRepeat).NotEmpty().WithMessage(EmptyPasswordRepeat);
            RuleFor(e => e.NewPassword).Equal(e => e.NewPasswordRepeat).WithMessage(NewPasswordNotEqual);
        }
    }
}