import { Outlet } from "react-router";
import React from "react";
import MainHeader from "../components/main-header";
import MainContent from "../components/main-content";
import RefundNewDialog from "../contexts/refunds/components/refund-new-dialog";

export default function LayoutMain() {
  const [isNewRefundOpen, setIsNewRefundOpen] = React.useState(false);

  return (
    <>
      <MainHeader
        className="mt-9"
        onNewRefund={() => setIsNewRefundOpen(true)}
      />
      <MainContent>
        <Outlet context={{ openNewRefund: () => setIsNewRefundOpen(true) }} />
      </MainContent>
      <RefundNewDialog
        open={isNewRefundOpen}
        onOpenChange={setIsNewRefundOpen}
      />
    </>
  );
}
