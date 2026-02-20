"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { calculatePNL, saveTrade } from "@/lib/storage";
import { Trade } from "@/lib/types";

const tradeSchema = z.object({
  pair: z.string().min(1, "Pair is required").toUpperCase(),
  side: z.enum(["long", "short"]),
  entryPrice: z.coerce.number().positive("Entry price must be positive"),
  exitPrice: z.coerce.number().positive("Exit price must be positive"),
  size: z.coerce.number().positive("Size must be positive"),
  fees: z.coerce.number().min(0, "Fees cannot be negative"),
  reason: z.string().min(1, "Strategy/Reason is required"),
});

type TradeFormValues = z.infer<typeof tradeSchema>;

export function TradeForm() {
  const router = useRouter();
  const [pnlPreview, setPnlPreview] = useState<{
    pnl: number;
    pnlPercent: number;
  } | null>(null);

  const form = useForm<TradeFormValues>({
    resolver: zodResolver(tradeSchema),
    defaultValues: {
      pair: "",
      side: "long",
      entryPrice: 0,
      exitPrice: 0,
      size: 0,
      fees: 0,
      reason: "",
    },
  });

  const entryPrice = form.watch("entryPrice");
  const exitPrice = form.watch("exitPrice");
  const size = form.watch("size");
  const fees = form.watch("fees");
  const side = form.watch("side");

  useEffect(() => {
    if (entryPrice && exitPrice && size) {
      const result = calculatePNL(side, entryPrice, exitPrice, size, fees || 0);
      setPnlPreview(result);
    } else {
      setPnlPreview(null);
    }
  }, [entryPrice, exitPrice, size, fees, side]);

  async function onSubmit(values: TradeFormValues) {
    const { pnl, pnlPercent } = calculatePNL(
      values.side,
      values.entryPrice,
      values.exitPrice,
      values.size,
      values.fees
    );

    const trade: Trade = {
      id: Date.now().toString(),
      pair: values.pair,
      side: values.side,
      entryPrice: values.entryPrice,
      exitPrice: values.exitPrice,
      size: values.size,
      fees: values.fees,
      reason: values.reason,
      pnl,
      pnlPercent,
      createdAt: new Date().toISOString(),
    };

    saveTrade(trade);
    router.push("/");
  }

  return (
    <div className="ml-64 space-y-8 px-8 py-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Log a Trade</h1>
        <p className="text-muted-foreground">
          Record your trade details and calculate PNL automatically.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card className="border-border/40 bg-card/40">
            <CardHeader>
              <CardTitle>Trade Details</CardTitle>
              <CardDescription>
                Enter your entry and exit information
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid gap-4 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="pair"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Trading Pair</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="BTCUSDT"
                              {...field}
                            />
                          </FormControl>
                          <FormDescription>
                            e.g., BTCUSDT, ETHUSDT
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="side"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Side</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="long">Long</SelectItem>
                              <SelectItem value="short">Short</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="entryPrice"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Entry Price</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="0.00"
                              step="0.01"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="exitPrice"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Exit Price</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="0.00"
                              step="0.01"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="size"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Size (USD)</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="0.00"
                              step="0.01"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="fees"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Fees (USD)</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="0.00"
                              step="0.01"
                              {...field}
                            />
                          </FormControl>
                          <FormDescription>
                            Trading fees and slippage
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="reason"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Strategy / Reason</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Why did you take this trade? What was your strategy?"
                            className="resize-none"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    className="w-full"
                    size="lg"
                    disabled={form.formState.isSubmitting}
                  >
                    {form.formState.isSubmitting ? "Saving..." : "Save Trade"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>

        {/* PNL Preview Card */}
        {pnlPreview && (
          <div className="lg:col-span-1">
            <Card className="sticky top-24 border-border/40 bg-card/40">
              <CardHeader>
                <CardTitle className="text-lg">PNL Preview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">PNL</p>
                  <p
                    className={`text-3xl font-bold ${
                      pnlPreview.pnl >= 0 ? "text-accent" : "text-secondary"
                    }`}
                  >
                    ${pnlPreview.pnl.toFixed(2)}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">PNL %</p>
                  <p
                    className={`text-2xl font-bold ${
                      pnlPreview.pnlPercent >= 0
                        ? "text-accent"
                        : "text-secondary"
                    }`}
                  >
                    {pnlPreview.pnlPercent > 0 ? "+" : ""}
                    {pnlPreview.pnlPercent.toFixed(2)}%
                  </p>
                </div>

                <div className="border-t border-border/50 pt-4">
                  <p className="text-xs text-muted-foreground">
                    This is a live preview. Click "Save Trade" to confirm.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}