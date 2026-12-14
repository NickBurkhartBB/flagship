/**
 * @jest-environment-options {"requireTemplate": true}
 */

/// <reference types="@brandingbrand/code-jest-config" />

import {fs, path} from '@brandingbrand/code-cli-kit';

import plugin, {KSP_PROPERTY, POD_PATCH} from '../src';

describe('plugin-async-storage', () => {
  it('ios', async () => {
    await plugin.ios?.(__flagship_code_build_config, {} as any);
    await plugin.ios?.(__flagship_code_build_config, {} as any);

    const podfile = await fs.readFile(path.ios.podfile, 'utf-8');

    expect(podfile.split(POD_PATCH)).toHaveLength(2);
    expect(podfile).toMatch(
      /react_native_post_install\([\s\S]*?\)\n\n\s+# TEMP\(plugin-async-storage\)[\s\S]*?end\n\s+end\n\s+end\nend/,
    );
  });

  it('android', async () => {
    await plugin.android?.(__flagship_code_build_config, {} as any);
    await plugin.android?.(__flagship_code_build_config, {} as any);

    const gradleProperties = await fs.readFile(
      path.android.gradleProperties,
      'utf-8',
    );

    expect(gradleProperties.split(KSP_PROPERTY)).toHaveLength(2);
    expect(gradleProperties).toMatch(
      /\n\n# TEMP\(plugin-async-storage\): ksp for kotlin 2\.3\+\nAsyncStorage_kspVersion=2\.3\.7\n$/,
    );
  });
});
