using Model;
using ServiceSehati.Helpers;

namespace ServiceSehati.Test;

public class SimponiBillingUnitTest
{
    [Fact]
    public void TestRealExpiredDate()
    {
        var payment = new Payment
        {
            FirstDate = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc),
            Total = 1000
        };

        // Fact now before
        var firstNow = new DateTime(2024, 1, 7, 0, 0, 0, DateTimeKind.Utc); // 7 days
        var secondNow = new DateTime(2024, 2, 7, 0, 0, 0, DateTimeKind.Utc); // 7 days + 1 month
        var thirdNow = new DateTime(2024, 3, 7, 0, 0, 0, DateTimeKind.Utc); // 7 days + 2 months
        var fourthNow = new DateTime(2024, 4, 7, 0, 0, 0, DateTimeKind.Utc); // 7 days + 3 months

        var (firstExpiredDate, firstFineCount) = GetExpiredDateAndFineCount(payment, firstNow);
        var (secondExpiredDate, secondFineCount) = GetExpiredDateAndFineCount(payment, secondNow);
        var (thirdExpiredDate, thirdFineCount) = GetExpiredDateAndFineCount(payment, thirdNow);
        var (fourthExpiredDate, fourthFineCount) = GetExpiredDateAndFineCount(payment, fourthNow);

        var firstTotalWithFine = payment.Total + GetFine(payment, firstFineCount);
        var secondTotalWithFine = payment.Total + GetFine(payment, secondFineCount);
        var thirdTotalWithFine = payment.Total + GetFine(payment, thirdFineCount);
        var fourthTotalWithFine = payment.Total + GetFine(payment, fourthFineCount);

        // FACT now after
        var firstNowAfter = new DateTime(2024, 1, 8, 0, 0, 1, DateTimeKind.Utc);
        var secondNowAfter = new DateTime(2024, 2, 8, 0, 0, 1, DateTimeKind.Utc);
        var thirdNowAfter = new DateTime(2024, 3, 8, 0, 0, 1, DateTimeKind.Utc);
        var fourthNowAfter = new DateTime(2024, 4, 8, 0, 0, 1, DateTimeKind.Utc);

        var (firstExpiredDateAfter, firstFineCountAfter) = GetExpiredDateAndFineCount(payment, firstNowAfter);
        var (secondExpiredDateAfter, secondFineCountAfter) = GetExpiredDateAndFineCount(payment, secondNowAfter);
        var (thirdExpiredDateAfter, thirdFineCountAfter) = GetExpiredDateAndFineCount(payment, thirdNowAfter);
        var (fourthExpiredDateAfter, fourthFineCountAfter) = GetExpiredDateAndFineCount(payment, fourthNowAfter);

        var firstTotalWithFineAfter = payment.Total + GetFine(payment, firstFineCountAfter);
        var secondTotalWithFineAfter = payment.Total + GetFine(payment, secondFineCountAfter);
        var thirdTotalWithFineAfter = payment.Total + GetFine(payment, thirdFineCountAfter);
        var fourthTotalWithFineAfter = payment.Total + GetFine(payment, fourthFineCountAfter);

        // Assert now before
        Assert.Equal(new DateTime(2024, 1, 8, 0, 0, 0, DateTimeKind.Utc), firstExpiredDate);
        Assert.Equal(0, firstFineCount);
        Assert.Equal(payment.Total, firstTotalWithFine);

        Assert.Equal(new DateTime(2024, 2, 8, 0, 0, 0, DateTimeKind.Utc), secondExpiredDate);
        Assert.Equal(1, secondFineCount);
        Assert.Equal(payment.Total * 1.02m, secondTotalWithFine);

        Assert.Equal(new DateTime(2024, 3, 8, 0, 0, 0, DateTimeKind.Utc), thirdExpiredDate);
        Assert.Equal(2, thirdFineCount);
        Assert.Equal(payment.Total * 1.04m, thirdTotalWithFine);

        Assert.Equal(new DateTime(2024, 4, 8, 0, 0, 0, DateTimeKind.Utc), fourthExpiredDate);
        Assert.Equal(3, fourthFineCount);
        Assert.Equal(payment.Total * 1.06m, fourthTotalWithFine);

        // Assert now after
        Assert.Equal(new DateTime(2024, 2, 8, 0, 0, 0, DateTimeKind.Utc), firstExpiredDateAfter);
        Assert.Equal(1, firstFineCountAfter);
        Assert.Equal(payment.Total * 1.02m, firstTotalWithFineAfter);

        Assert.Equal(new DateTime(2024, 3, 8, 0, 0, 0, DateTimeKind.Utc), secondExpiredDateAfter);
        Assert.Equal(2, secondFineCountAfter);
        Assert.Equal(payment.Total * 1.04m, secondTotalWithFineAfter);

        Assert.Equal(new DateTime(2024, 4, 8, 0, 0, 0, DateTimeKind.Utc), thirdExpiredDateAfter);
        Assert.Equal(3, thirdFineCountAfter);
        Assert.Equal(payment.Total * 1.06m, thirdTotalWithFineAfter);

        Assert.Equal(new DateTime(2024, 5, 8, 0, 0, 0, DateTimeKind.Utc), fourthExpiredDateAfter);
        Assert.Equal(4, fourthFineCountAfter);
        Assert.Equal(payment.Total * 1.08m, fourthTotalWithFineAfter);
    }

    [Fact]
    public void TestMinuteExpiredDate()
    {
        var payment = new Payment
        {
            FirstDate = new DateTime(2024, 1, 1, 0, 0, 0, DateTimeKind.Utc),
            Total = 1000
        };

        // Fact now before
        var firstNow = new DateTime(2024, 1, 1, 0, 4, 0, DateTimeKind.Utc); 
        var secondNow = new DateTime(2024, 1, 1, 0, 9, 0, DateTimeKind.Utc); 
        var thirdNow = new DateTime(2024, 1, 1, 0, 14, 0, DateTimeKind.Utc); 
        var fourthNow = new DateTime(2024, 1, 1, 0, 19, 0, DateTimeKind.Utc); 

        var (firstExpiredDate, firstFineCount) = GetMinuteExpiredDateAndFineCount(payment, firstNow);
        var (secondExpiredDate, secondFineCount) = GetMinuteExpiredDateAndFineCount(payment, secondNow);
        var (thirdExpiredDate, thirdFineCount) = GetMinuteExpiredDateAndFineCount(payment, thirdNow);
        var (fourthExpiredDate, fourthFineCount) = GetMinuteExpiredDateAndFineCount(payment, fourthNow);

        var firstTotalWithFine = payment.Total + GetFine(payment, firstFineCount);
        var secondTotalWithFine = payment.Total + GetFine(payment, secondFineCount);
        var thirdTotalWithFine = payment.Total + GetFine(payment, thirdFineCount);
        var fourthTotalWithFine = payment.Total + GetFine(payment, fourthFineCount);

        // FACT now after
        var firstNowAfter = new DateTime(2024, 1, 1, 0, 6, 0, DateTimeKind.Utc);
        var secondNowAfter = new DateTime(2024, 1, 1, 0, 11, 1, DateTimeKind.Utc);
        var thirdNowAfter = new DateTime(2024, 1, 1, 0, 16, 1, DateTimeKind.Utc);
        var fourthNowAfter = new DateTime(2024, 1, 1, 0, 21, 1, DateTimeKind.Utc);

        var (firstExpiredDateAfter, firstFineCountAfter) = GetMinuteExpiredDateAndFineCount(payment, firstNowAfter);
        var (secondExpiredDateAfter, secondFineCountAfter) = GetMinuteExpiredDateAndFineCount(payment, secondNowAfter);
        var (thirdExpiredDateAfter, thirdFineCountAfter) = GetMinuteExpiredDateAndFineCount(payment, thirdNowAfter);
        var (fourthExpiredDateAfter, fourthFineCountAfter) = GetMinuteExpiredDateAndFineCount(payment, fourthNowAfter);

        var firstTotalWithFineAfter = payment.Total + GetFine(payment, firstFineCountAfter);
        var secondTotalWithFineAfter = payment.Total + GetFine(payment, secondFineCountAfter);
        var thirdTotalWithFineAfter = payment.Total + GetFine(payment, thirdFineCountAfter);
        var fourthTotalWithFineAfter = payment.Total + GetFine(payment, fourthFineCountAfter);

        // Assert now before
        Assert.Equal(new DateTime(2024, 1, 1, 0, 5, 0, DateTimeKind.Utc), firstExpiredDate);
        Assert.Equal(0, firstFineCount);
        Assert.Equal(payment.Total, firstTotalWithFine);

        Assert.Equal(new DateTime(2024, 1, 1, 0, 10, 0, DateTimeKind.Utc), secondExpiredDate);
        Assert.Equal(1, secondFineCount);
        Assert.Equal(payment.Total * 1.02m, secondTotalWithFine);

        Assert.Equal(new DateTime(2024, 1, 1, 0, 15, 0, DateTimeKind.Utc), thirdExpiredDate);
        Assert.Equal(2, thirdFineCount);
        Assert.Equal(payment.Total * 1.04m, thirdTotalWithFine);

        Assert.Equal(new DateTime(2024, 1, 1, 0, 20, 0, DateTimeKind.Utc), fourthExpiredDate);
        Assert.Equal(3, fourthFineCount);
        Assert.Equal(payment.Total * 1.06m, fourthTotalWithFine);

        // Assert now after
        Assert.Equal(new DateTime(2024, 1, 1, 0, 10, 0, DateTimeKind.Utc), firstExpiredDateAfter);
        Assert.Equal(1, firstFineCountAfter);
        Assert.Equal(payment.Total * 1.02m, firstTotalWithFineAfter);

        Assert.Equal(new DateTime(2024, 1, 1, 0, 15, 0, DateTimeKind.Utc), secondExpiredDateAfter);
        Assert.Equal(2, secondFineCountAfter);
        Assert.Equal(payment.Total * 1.04m, secondTotalWithFineAfter);

        Assert.Equal(new DateTime(2024, 1, 1, 0, 20, 0, DateTimeKind.Utc), thirdExpiredDateAfter);
        Assert.Equal(3, thirdFineCountAfter);
        Assert.Equal(payment.Total * 1.06m, thirdTotalWithFineAfter);

        Assert.Equal(new DateTime(2024, 1, 1, 0, 25, 0, DateTimeKind.Utc), fourthExpiredDateAfter);
        Assert.Equal(4, fourthFineCountAfter);
        Assert.Equal(payment.Total * 1.08m, fourthTotalWithFineAfter);
    }

    public (DateTime, int) GetExpiredDateAndFineCount(Payment payment, DateTime now)
    {
        var expiredDate = payment.FirstDate.Value.AddDays(7);
        var fineCount = 0;

        var differenceInSeconds = (now - payment.FirstDate.Value).TotalSeconds;
        if (differenceInSeconds > 604800) // 7 days in seconds
        {
            var differenceInMonths = DateTimeSpan.Compare(expiredDate, now).Months;
            expiredDate = expiredDate.AddMonths(differenceInMonths + 1);
            fineCount = differenceInMonths + 1;
        }

        return (expiredDate, fineCount);
    }

    public (DateTime, int) GetMinuteExpiredDateAndFineCount(Payment payment, DateTime now)
    {
        var expiredDate = payment.FirstDate.Value.AddMinutes(5);
        var fineCount = 0;

        var differenceInSeconds = (now - payment.FirstDate.Value).TotalSeconds;
        if (differenceInSeconds > 300) // 5 minutes in seconds
        {
            var differenceIn5MinuteInterval = DateTimeSpan.Compare(expiredDate, now).Minutes / 5;
            expiredDate = expiredDate.AddMinutes((differenceIn5MinuteInterval + 1) * 5);
            fineCount = differenceIn5MinuteInterval + 1;
        }

        return (expiredDate, fineCount);
    }

    public decimal GetFine(Payment payment, int fineCount)
    {
        return payment.Total * Math.Min(fineCount, 24) * new decimal(0.02);
    }
}
