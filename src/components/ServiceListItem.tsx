import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { ServiceIcon } from "@/components/ServiceIcon";
import type { AWSService } from "@/types/aws";
import { getServicePath } from "@/lib/aws-data";

interface ServiceListItemProps {
  service: AWSService;
}

export function ServiceListItem({ service }: ServiceListItemProps) {
  return (
    <Link
      to={getServicePath(service)}
      className="group block p-5 bg-card border border-border rounded-lg transition-colors hover:border-foreground/30"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-start gap-2 mb-1.5">
            <ServiceIcon icon={service.icon} className="h-5 w-5 mt-1" />
            <h2 className="font-semibold text-foreground text-lg tracking-tight min-w-0 break-words">
              {service.service_name}
            </h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed ">
            {service.description}
          </p>
        </div>
        <ChevronRight aria-hidden="true" className="w-4 h-4 text-muted-foreground/50 group-hover:text-accent shrink-0 mt-1" />
      </div>
    </Link>
  );
}
