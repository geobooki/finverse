import { expect, test, type Page } from '@playwright/test';

async function add(page: Page, value: string) {
  await page.getByLabel('한 줄로 거래 입력').fill(value);
  await page.getByRole('button', { name: '기록하기' }).click();
  await page.getByRole('button', { name: '기록 저장하기' }).click();
}

test('수입과 지출의 추가·수정·삭제를 합계와 함께 검증한다', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('아직 기록이 없어요')).toBeVisible();
  await add(page, '급여 3200000');
  await add(page, '한양순대 10000 순대국밥');
  await expect(page.locator('.balance strong')).toHaveText('3,190,000원');
  await expect(page.locator('.stats')).toContainText('3,200,000원');
  await expect(page.locator('.stats')).toContainText('10,000원');
  await page.reload();
  await expect(page.locator('.balance strong')).toHaveText('3,190,000원');
  await page.locator('.record-main').filter({hasText:'급여'}).click();
  await page.getByLabel('금액 (원)').fill('3000000');
  await page.getByRole('button',{name:'수정 완료'}).click();
  await expect(page.locator('.balance strong')).toHaveText('2,990,000원');
  page.once('dialog', dialog => dialog.dismiss());
  await page.getByRole('button',{name:'급여 기록 삭제'}).click();
  await expect(page.locator('.balance strong')).toHaveText('2,990,000원');
  page.once('dialog', dialog => dialog.accept());
  await page.getByRole('button',{name:'급여 기록 삭제'}).click();
  await expect(page.locator('.balance strong')).toHaveText('-10,000원');
  await expect(page.getByLabel('별 5개 중 1개')).toBeVisible();
  page.once('dialog', dialog => dialog.accept());
  await page.getByRole('button',{name:'한양순대 기록 삭제'}).click();
  await expect(page.locator('.balance strong')).toHaveText('0원');
  await expect(page.getByLabel('별 5개 중 0개')).toBeVisible();
});

test('잘못된 입력과 직접 입력을 처리한다', async ({page}) => {
  await page.goto('/');
  await page.getByRole('button',{name:'기록하기'}).click();
  await expect(page.locator('.error[role=alert]')).toContainText('입력');
  await page.getByLabel('한 줄로 거래 입력').fill('가게 1000 2000');
  await page.getByRole('button',{name:'기록하기'}).click();
  await expect(page.locator('.error[role=alert]')).toContainText('여러 개');
  await page.getByRole('button',{name:'직접 입력하기'}).click();
  await page.getByRole('button',{name:'기록 저장하기'}).click();
  await expect(page.locator('.error[role=alert]')).toContainText('확인');
  await page.getByLabel('거래 유형').selectOption('income');
  await page.getByLabel('거래처 또는 종목명').fill('기타 수입');
  await page.getByLabel('금액 (원)').fill('50000');
  await page.getByRole('button',{name:'기록 저장하기'}).click();
  await expect(page.locator('.balance strong')).toHaveText('50,000원');
});

test('과거 달 거래와 투자 거래는 이번 달 수입·지출에서 제외된다', async ({page}) => {
  await page.goto('/');
  await page.getByRole('button',{name:'직접 입력하기'}).click();
  await page.getByLabel('거래처 또는 종목명').fill('예전 지출');
  await page.getByLabel('금액 (원)').fill('10000');
  await page.getByLabel('날짜').fill('2000-01-01');
  await page.getByRole('button',{name:'기록 저장하기'}).click();
  await add(page, '삼성전자 300000 매수');
  await expect(page.locator('.balance strong')).toHaveText('0원');
  await expect(page.locator('.investment')).toContainText('매수 300,000원');
  await expect(page.getByLabel('별 5개 중 2개')).toBeVisible();
});

test('저장 실패를 알리고 작성 중인 기록을 보존한다', async ({page}) => {
  await page.goto('/');
  await expect(page.getByText('아직 기록이 없어요')).toBeVisible();
  await page.evaluate(() => { Storage.prototype.setItem = () => { throw new Error('storage full'); }; });
  await page.getByLabel('한 줄로 거래 입력').fill('커피 5000');
  await page.getByRole('button',{name:'기록하기'}).click();
  await page.getByRole('button',{name:'기록 저장하기'}).click();
  await expect(page.locator('.error[role=alert]')).toContainText('저장하지 못했어요');
  await expect(page.getByLabel('거래처 또는 종목명')).toHaveValue('커피');
});

test('모바일에서 기록과 로고·탭 아이콘을 확인한다', async ({page}) => {
  await page.setViewportSize({width:375,height:812});
  await page.goto('/');
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href','/funiverse-mark.svg');
  expect((await page.request.get('/funiverse-mark.svg')).status()).toBe(200);
  await expect(page.locator('.brand img')).toBeVisible();
  await add(page, 'GS25 3500');
  await expect(page.locator('.record-main')).toContainText('GS25');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
  await page.screenshot({path:'test-results/mobile-review.png',fullPage:true});
});

test('별 다섯 개 완성과 삭제 후 감소를 검증한다', async ({page}) => {
  await page.goto('/');
  for (let i=1; i<=5; i++) await add(page, `가게${i} ${i*1000}`);
  await expect(page.getByLabel('별 5개 중 5개')).toBeVisible();
  await expect(page.getByText('첫 번째 별자리 완성!')).toBeVisible();
  page.once('dialog', dialog => dialog.accept());
  await page.getByRole('button',{name:'가게5 기록 삭제'}).click();
  await expect(page.getByLabel('별 5개 중 4개')).toBeVisible();
  await page.reload();
  await expect(page.getByLabel('별 5개 중 4개')).toBeVisible();
});

test('손상된 저장 데이터를 덮어쓰지 않도록 입력을 차단한다', async ({page}) => {
  await page.addInitScript(() => localStorage.setItem('funiverse.transactions.v1', '{invalid'));
  await page.goto('/');
  await expect(page.locator('.alert')).toContainText('불러오지 못했어요');
  await expect(page.getByLabel('한 줄로 거래 입력')).toBeDisabled();
  await expect(page.getByRole('button',{name:'직접 입력하기'})).toBeDisabled();
});

test('금액을 앞에 쓰거나 원 단위를 붙여도 기록된다', async ({page}) => {
  await page.goto('/');
  await add(page,'4000원 커피');
  await add(page,'택시 3,000원 교통');
  await expect(page.locator('.balance strong')).toHaveText('-7,000원');
  await expect(page.locator('.record-main').filter({hasText:'커피'})).toContainText('카페');
  await expect(page.locator('.record-main').filter({hasText:'택시'})).toContainText('교통');
});

test('별자리를 완성하고 다음 별자리를 확인하며 삭제하면 진행도가 감소한다', async ({page}) => {
  await page.goto('/');
  for(let i=1;i<=5;i++) await add(page, `첫기록${i} ${i*1000}`);
  await expect(page.getByRole('status')).toContainText('완성');
  await expect(page.getByRole('heading',{name:'카시오페이아자리'})).toBeVisible();
  await page.getByRole('button',{name:'다음 별자리'}).click();
  await expect(page.getByRole('heading',{name:'북두칠성'})).toBeVisible();
  await expect(page.getByLabel('북두칠성 별 7개 중 0개')).toBeVisible();
  await add(page,'두번째 6000');
  await expect(page.getByLabel('북두칠성 별 7개 중 1개')).toBeVisible();
  page.once('dialog',dialog=>dialog.accept());
  await page.getByRole('button',{name:'두번째 기록 삭제'}).click();
  await expect(page.getByLabel('카시오페이아자리 별 5개 중 5개')).toBeVisible();
  await page.getByRole('button',{name:'다음 별자리'}).click();
  await expect(page.getByLabel('북두칠성 별 7개 중 0개')).toBeVisible();
});
