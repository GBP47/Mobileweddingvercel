import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';

export function AccountsSection() {
  const [openAccountSide, setOpenAccountSide] = useState<'groom' | 'bride' | null>(null);
  const [copiedAccount, setCopiedAccount] = useState<string | null>(null);

  const handleCopyAccount = async (accountNumber: string) => {
    try {
      await navigator.clipboard.writeText(accountNumber);
      setCopiedAccount(accountNumber);
      setTimeout(() => setCopiedAccount(null), 2000);
    } catch {
      setCopiedAccount(null);
    }
  };

  return (
    <section id="accounts" className="px-7 pt-20 pb-20" aria-labelledby="accounts-heading">
      <div className="max-w-md mx-auto">
        <h2 id="accounts-heading" className="font-editorial text-[20px] text-ink mb-4">
          마음 전하실 곳
        </h2>
        <p className="text-[14px] text-ink/75 leading-[1.7] mb-8">
          축하해 주시는 마음만으로도 큰 기쁨입니다.
          <br />
          부득이하게 참석이 어려우신 분들을 위해 계좌번호를 함께 남깁니다.
        </p>

        <div className="border-t border-ink/80">
          {(['groom', 'bride'] as const).map((side) => {
            const isOpen = openAccountSide === side;
            const panelId = `accounts-${side}`;
            const sideAccounts = WEDDING_DATA.accounts.filter((a) => a.side === side);
            return (
              <div key={side} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => setOpenAccountSide(isOpen ? null : side)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full min-h-[56px] flex items-center justify-between text-left text-[15px] text-ink cursor-pointer"
                >
                  <span>{side === 'groom' ? '신랑 측' : '신부 측'}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-mute transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <ul id={panelId} className="pb-3">
                    {sideAccounts.map((acc) => {
                      const isCopied = copiedAccount === acc.accountNumber;
                      return (
                        <li
                          key={acc.accountNumber}
                          className="py-3 flex items-center justify-between gap-4 border-t border-line/70"
                        >
                          <div className="min-w-0">
                            <p className="text-[13px] text-mute">
                              {acc.roleLabel} <span className="text-ink/85">{acc.holder}</span>
                            </p>
                            <p className="text-[14px] text-ink tabular-nums mt-0.5 truncate">
                              {acc.bank} {acc.accountNumber}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => void handleCopyAccount(acc.accountNumber)}
                            aria-label={`${acc.holder} 계좌번호 복사`}
                            className={`min-h-[36px] min-w-[64px] px-3 text-[12px] border transition-colors shrink-0 cursor-pointer ${
                              isCopied
                                ? 'border-ink bg-ink text-paper'
                                : 'border-line text-ink/80 hover:border-ink/40'
                            }`}
                          >
                            {isCopied ? '복사했어요' : '복사'}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
