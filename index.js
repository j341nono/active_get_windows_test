import { activeWindow } from 'get-windows';

console.log('⏳ 3秒後にアクティブなウィンドウを取得します。');
console.log('ブラウザなど、他のアプリをクリックして待っていてください...');

setTimeout(async () => {
    try {
        const active = await activeWindow();
        console.log('\n=== 取得したウィンドウ ===');
        console.log(active);
    } catch (error) {
        console.error('エラーが発生しました:', error);
    }
}, 3000); // 3000ミリ秒 = 3秒
