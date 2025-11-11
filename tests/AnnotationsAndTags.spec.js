import {test} from '@playwright/test';

test.skip('skip the test', async ({page}) => {
    
});
test('not yet ready', async ({page}) => {
    test.fail();
    
});
test.fixme('test to be fixed', async ({page}) => {  
    test.fixme();

})

test('slow test', async ({page}) => {   
    test.slow();    
})

//  test.only('focus this test', async ({ page }) => {
   // Run only focused tests in the entire project
//  });

           