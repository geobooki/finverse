import { test, expect } from '@playwright/test';
test('기록을 저장하고 복원·수정·삭제하면 합계와 별이 함께 변경된다', async ({page})=>{
 await page.goto('/');
 await page.getByLabel('한 줄로 거래 입력').fill('한양순대 10,000 순대국밥');
 await page.getByRole('button',{name:'기록하기'}).click();
 await expect(page.getByRole('dialog')).toBeVisible();
 await page.getByRole('button',{name:'기록 저장하기'}).click();
 await expect(page.getByLabel('별 5개 중 1개')).toBeVisible();
 await expect(page.getByText('10,000원',{exact:false}).first()).toBeVisible();
 await page.reload();
 await expect(page.locator('.record-main').filter({hasText:'한양순대'})).toBeVisible();
 await page.locator('.record-main').filter({hasText:'한양순대'}).click();
 await page.getByLabel('금액 (원)').fill('12000');
 await page.getByRole('button',{name:'수정 완료'}).click();
 await expect(page.getByText('12,000원',{exact:false}).first()).toBeVisible();
 page.once('dialog',d=>d.accept());
 await page.getByRole('button',{name:'한양순대 기록 삭제'}).click();
 await expect(page.getByLabel('별 5개 중 0개')).toBeVisible();
 await expect(page.getByText('아직 기록이 없어요')).toBeVisible();
});
test('투자 기록은 수입·지출과 구분된다',async({page})=>{
 await page.goto('/'); await page.getByLabel('한 줄로 거래 입력').fill('삼성전자 300000 매수'); await page.getByRole('button',{name:'기록하기'}).click(); await page.getByRole('button',{name:'기록 저장하기'}).click(); await expect(page.getByText('매수 300,000원',{exact:false})).toBeVisible(); await expect(page.getByLabel('별 5개 중 1개')).toBeVisible();
});
