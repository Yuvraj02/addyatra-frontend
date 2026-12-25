import { PageContainer } from "@/components/common/layout/page-container";
import { Card } from "@/components/common/ui/card";
import { typography } from "@/config/typography";

export default function DriverFuturePage() {
  return (
    <PageContainer className="py-16">
      <Card>
        <h1 className={typography.h2}>Driver dashboard</h1>
        <p className="mt-3 text-sm text-muted">
          Reserved for a future phase. The backend already supports the DRIVER
          role so this experience can land without restructuring.
        </p>
      </Card>
    </PageContainer>
  );
}
